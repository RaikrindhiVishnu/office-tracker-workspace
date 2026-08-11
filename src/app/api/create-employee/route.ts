import { NextRequest, NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { sendEmployeeWelcomeEmail } from "@/lib/sendEmail";

function generatePassword(): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#$!";
  return Array.from({ length: 10 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join("");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, name, ...otherData } = body;

    if (!email || !name) {
      return NextResponse.json(
        { error: "Email and name are required" },
        { status: 400 }
      );
    }

    const companyId = otherData.companyId;
    if (!companyId) {
      return NextResponse.json({ error: "Company ID is missing." }, { status: 400 });
    }

    // 1️⃣ Enforce Subscription Limits
    const companyRef = adminDb.collection("companies").doc(companyId);
    const companySnap = await companyRef.get();
    
    if (!companySnap.exists) {
      return NextResponse.json({ error: "Company not found." }, { status: 404 });
    }
    
    const companyData = companySnap.data();
    const plan = companyData?.plan?.id || "starter";
    const seatLimits: Record<string, number> = {
      starter: 10,
      pro: 50,
      enterprise: 9999
    };
    const maxSeats = seatLimits[plan] || 10;

    const usersSnap = await adminDb.collection("users").where("companyId", "==", companyId).count().get();
    const currentUsers = usersSnap.data().count;

    if (currentUsers >= maxSeats) {
      return NextResponse.json(
        { error: `Subscription limit reached. Your ${plan.toUpperCase()} plan allows a maximum of ${maxSeats} employees. Please upgrade your plan.` },
        { status: 403 }
      );
    }

    const tempPassword = generatePassword();

    // 1️⃣ Create Firebase Auth user
    const userRecord = await adminAuth.createUser({
      email: email.trim().toLowerCase(),
      password: tempPassword,
      displayName: name,
    });

    // 3️⃣ Save to Firestore
    await adminDb.collection("users").doc(userRecord.uid).set({
      uid: userRecord.uid,
      email: email.trim().toLowerCase(),
      name,
      accountType: otherData.accountType || "EMPLOYEE",
      role: otherData.accountType || otherData.role || "EMPLOYEE",
      department: otherData.department || "SALES",
      mustChangePassword: true,
      createdAt: new Date().toISOString(),
      ...otherData,
    });

    // 4️⃣ Send welcome email
    await sendEmployeeWelcomeEmail({ email, name, tempPassword });

    return NextResponse.json({ success: true, uid: userRecord.uid });
  } catch (error: any) {
    console.error("Create employee error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}