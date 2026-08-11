import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  // We don't throw an error to prevent breaking the build during development
  console.warn('Missing STRIPE_SECRET_KEY environment variable. Billing features will not work.');
}

// Initialize Stripe with the secret key from environment variables
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock', {
  apiVersion: '2026-06-24.dahlia' as any, // using latest or closest to what is currently required
  appInfo: {
    name: 'Office Tracker Workspace',
    version: '0.1.0'
  }
});

/**
 * Creates a Stripe Checkout Session for a subscription plan
 */
export async function createCheckoutSession(
  companyId: string, 
  priceId: string, 
  customerEmail: string, 
  successUrl: string, 
  cancelUrl: string
) {
  if (process.env.STRIPE_SECRET_KEY === 'sk_test_mock' || !process.env.STRIPE_SECRET_KEY) {
    // Return a mock URL for development if no stripe key is provided
    return { url: `${successUrl}?mock_session_id=12345` };
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    billing_address_collection: 'required',
    customer_email: customerEmail,
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: cancelUrl,
    client_reference_id: companyId,
    metadata: {
      companyId,
    }
  });

  return session;
}
