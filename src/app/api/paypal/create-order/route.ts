
import { NextRequest, NextResponse } from 'next/server';
import {
  Client,
  Environment,
  LogLevel,
  OrdersController,
} from '@paypal/paypal-server-sdk';

const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID || "AQ9wBzuzodTcNID_aMhG2Ztib0Xfu5WjpiwoW90bScZqAZ2xk0WewO5Hu72ZaHfk0wgfLttVZF6YvHWF";
const PAYPAL_CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET;

// Initialize the PayPal Server SDK client
const client = new Client({
  clientCredentialsAuthCredentials: {
    oAuthClientId: PAYPAL_CLIENT_ID,
    oAuthClientSecret: PAYPAL_CLIENT_SECRET || '',
  },
  timeout: 0,
  environment: Environment.Sandbox, // Change to Environment.Production for live
  logging: {
    logLevel: LogLevel.Info,
    logRequest: { logBody: true },
    logResponse: { logHeaders: true },
  },
});

const ordersController = new OrdersController(client);

export async function POST(req: NextRequest) {
  try {
    const collect = {
      body: {
        intent: 'CAPTURE',
        purchaseUnits: [
          {
            amount: {
              currencyCode: 'USD',
              value: '45.00', // Representative cost for the Standard Plan
              breakdown: {
                itemTotal: { currencyCode: 'USD', value: '45.00' }
              }
            },
            description: "InsureChime Standard Plan - 1 Month Funding",
          },
        ],
      },
      prefer: 'return=minimal',
    };

    const { body } = await ordersController.ordersCreate(collect);
    const jsonResponse = typeof body === 'string' ? JSON.parse(body) : body;

    return NextResponse.json(jsonResponse);
  } catch (error: any) {
    console.error('Failed to create PayPal order:', error);
    return NextResponse.json({ error: 'Failed to create order.' }, { status: 500 });
  }
}
