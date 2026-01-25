import { NextRequest, NextResponse } from 'next/server';
import { PAYPAL_API_URL, PAYPAL_CLIENT_ID, PAYPAL_SECRET } from '@/lib/paypal';

async function getPayPalAccessToken() {
  const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`).toString('base64');
  
  const response = await fetch(`${PAYPAL_API_URL}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  const data = await response.json();
  return data.access_token;
}

export async function POST(request: NextRequest) {
  try {
    const { amount } = await request.json();

    if (!amount || Number(amount) < 1) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }

    const accessToken = await getPayPalAccessToken();

    const response = await fetch(`${PAYPAL_API_URL}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [
          {
            amount: {
              currency_code: 'USD',
              value: amount,
            },
            description: 'NGO Donation',
          },
        ],
      }),
    });

    const order = await response.json();

    if (!response.ok) {
      console.error('[v0] PayPal order creation error:', order);
      return NextResponse.json({ error: 'Failed to create PayPal order' }, { status: 500 });
    }

    return NextResponse.json({ orderId: order.id });
  } catch (error) {
    console.error('[v0] Error creating PayPal order:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
