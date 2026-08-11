import { db } from "./firebase";
import { collection, addDoc, getDocs, query, where, Timestamp, updateDoc, doc, getDoc } from "firebase/firestore";
import { v4 as uuidv4 } from "uuid";

export interface Invitation {
  id?: string;
  email: string;
  role: string;
  department: string;
  companyId: string;
  token: string;
  status: "pending" | "accepted" | "expired";
  createdAt: Timestamp;
  expiresAt: Timestamp;
}

export async function createInvitation(email: string, role: string, department: string, companyId: string) {
  // Check if pending invite already exists
  const q = query(
    collection(db, "invitations"),
    where("email", "==", email),
    where("companyId", "==", companyId),
    where("status", "==", "pending")
  );
  
  const snapshot = await getDocs(q);
  if (!snapshot.empty) {
    throw new Error("A pending invitation already exists for this email.");
  }

  const token = uuidv4();
  const now = new Date();
  const expiresAt = new Date();
  expiresAt.setDate(now.getDate() + 7); // 7 days expiration

  const invite: Invitation = {
    email,
    role,
    department,
    companyId,
    token,
    status: "pending",
    createdAt: Timestamp.fromDate(now),
    expiresAt: Timestamp.fromDate(expiresAt)
  };

  const docRef = await addDoc(collection(db, "invitations"), invite);
  
  // In a real app, you would send the email here using an API (e.g. SendGrid or a Firebase Extension)
  // await sendInviteEmail(email, token);
  
  return { ...invite, id: docRef.id };
}

export async function getInvitationByToken(token: string): Promise<Invitation | null> {
  const q = query(
    collection(db, "invitations"),
    where("token", "==", token)
  );
  
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  
  const docSnap = snapshot.docs[0];
  return { id: docSnap.id, ...docSnap.data() } as Invitation;
}

export async function markInvitationAccepted(inviteId: string) {
  const docRef = doc(db, "invitations", inviteId);
  await updateDoc(docRef, { status: "accepted" });
}
