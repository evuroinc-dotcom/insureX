import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
});

export async function POST(req: NextRequest) {
  try {
    // Determine origin, falling back to production domain for safety
    const origin = req.headers.get('origin') || 'https://www.insurechimepets.com';

    // In a real app, you would get user details, products, and prices
    // from your database or session. For this demo, we'll use dummy data.
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'InsureChime Standard Plan - 3 Months',
              description: 'One-time payment for 3 months of pet insurance coverage.',
            },
            unit_amount: 13500, // Amount in cents ($135.00 for 3 months)
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/dashboard?payment_success=true`,
      cancel_url: `${origin}/dashboard?payment_canceled=true`,
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (err: any) {
    console.error('Stripe Checkout Error:', err);
    return NextResponse.json({ error: { message: err.message } }, { status: 500 });
  }
}
