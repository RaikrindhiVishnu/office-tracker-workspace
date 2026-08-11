import { NextRequest, NextResponse } from "next/server";
import { createCheckoutSession } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  try {
    const { companyId, priceId, customerEmail } = await req.json();

    if (!companyId || !priceId || !customerEmail) {
      return NextResponse.json(
        { error: "Missing required parameters" },
        { status: 400 }
      );
    }

    // Get the base URL for success/cancel redirects
    const protocol = req.headers.get("x-forwarded-proto") || "http";
    const host = req.headers.get("host");
    const baseUrl = `${protocol}://${host}`;

    const session = await createCheckoutSession(
      companyId,
      priceId,
      customerEmail,
      `${baseUrl}/superadmin?activeTab=billing&session_id={CHECKOUT_SESSION_ID}`,
      `${baseUrl}/superadmin?activeTab=billing&canceled=true`
    );

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json(
      { error: err.message || "Internal server error" },
      { status: 500 }
    );
  }
}
