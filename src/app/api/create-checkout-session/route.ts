import { NextResponse } from 'next/server';
import Stripe from 'stripe';

// Initialize Stripe conditionally to prevent crashes if env var is missing
const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2026-06-24.dahlia' as any })
  : null;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { plan, companyId, userId, email } = body;

    let priceId = "";
    if (plan === "professional") {
      priceId = process.env.STRIPE_PRICE_ID_PROFESSIONAL || "price_professional_placeholder";
    } else if (plan === "business") {
      priceId = process.env.STRIPE_PRICE_ID_BUSINESS || "price_business_placeholder";
    } else if (plan === "enterprise") {
      priceId = process.env.STRIPE_PRICE_ID_ENTERPRISE || "price_enterprise_placeholder";
    } else {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const host = req.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Fallback if Stripe is not configured (Demo Mode)
    if (!stripe || priceId.includes("placeholder")) {
      console.warn("Stripe is not fully configured. Using simulated checkout URL.");
      // In a real app, you'd fail here. For the demo, we redirect to a success page or dashboard.
      return NextResponse.json({ 
        url: `${host}/admin?checkout=success&simulated=true`
      });
    }

    // Actual Stripe Checkout Session creation
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: email,
      client_reference_id: companyId,
      metadata: {
        companyId,
        ownerId: userId,
        plan
      },
      line_items: [
        {
          price: priceId,
          quantity: 1, // You might dynamically calculate this based on user count
        },
      ],
      mode: 'subscription',
      success_url: `${host}/admin?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${host}/signup?canceled=true`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error("Error creating checkout session:", err);
    return NextResponse.json({ error: err.message || "Internal Server Error" }, { status: 500 });
  }
}
