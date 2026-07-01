
import { NextRequest, NextResponse } from 'next/server';
import {
  Client,
  Environment,
  LogLevel,
  OrdersController,
} from '@paypal/paypal-server-sdk';

const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID || "AQ9wBzuzodTcNID_aMhG2Ztib0Xfu5WjpiwoW90bScZqAZ2xk0WewO5Hu72ZaHfk0wgfLttVZF6YvHWF";
const PAYPAL_CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET;

const client = new Client({
  clientCredentialsAuthCredentials: {
    oAuthClientId: PAYPAL_CLIENT_ID,
    oAuthClientSecret: PAYPAL_CLIENT_SECRET || '',
  },
  timeout: 0,
  environment: Environment.Sandbox,
  logging: {
    logLevel: LogLevel.Info,
    logRequest: { logBody: true },
    logResponse: { logHeaders: true },
  },
});

const ordersController = new OrdersController(client);

export async function POST(req: NextRequest) {
  try {
    const { orderID } = await req.json();

    const collect = {
      id: orderID,
      prefer: 'return=minimal',
    };

    const { body } = await ordersController.ordersCapture(collect);
    const jsonResponse = typeof body === 'string' ? JSON.parse(body) : body;

    return NextResponse.json(jsonResponse);
  } catch (error: any) {
    console.error('Failed to capture PayPal order:', error);
    return NextResponse.json({ error: 'Failed to capture order.' }, { status: 500 });
  }
}
