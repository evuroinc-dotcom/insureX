import { CheckoutPaymentIntent } from "@paypal/paypal-server-sdk";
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

const SHIPPING_OPTIONS = [
  { id: 'standard', label: 'Standard Shipping', amount: '5.00', selected: true },
  { id: 'express', label: 'Express Shipping', amount: '15.00', selected: false },
];

const ITEM_TOTAL = '100.00';

function orderTotal(shippingAmount: string) {
  return (parseFloat(ITEM_TOTAL) + parseFloat(shippingAmount)).toFixed(2);
}

export async function POST(req: NextRequest) {
  try {
    const selectedShipping = SHIPPING_OPTIONS.find((o) => o.selected) || SHIPPING_OPTIONS[0];

    const collect = {
      body: {
        intent: CheckoutPaymentIntent.Capture,
        purchaseUnits: [
          {
            amount: {
              currencyCode: 'USD',
              value: orderTotal(selectedShipping.amount),
              breakdown: {
                itemTotal: { currencyCode: 'USD', value: ITEM_TOTAL },
                shipping: { currencyCode: 'USD', value: selectedShipping.amount }
              }
            },
            description: "InsureChime Funding - Standard Deposit",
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
