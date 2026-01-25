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
    const { orderId, message, isAnonymous } = await request.json();

    if (!orderId) {
      return NextResponse.json({ error: 'Order ID required' }, { status: 400 });
    }

    const accessToken = await getPayPalAccessToken();

    const response = await fetch(`${PAYPAL_API_URL}/v2/checkout/orders/${orderId}/capture`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    const captureData = await response.json();

    if (!response.ok) {
      console.error('[v0] PayPal capture error:', captureData);
      return NextResponse.json({ error: 'Failed to capture payment' }, { status: 500 });
    }

    // Here you would save the donation to your database
    // For now, we'll just return success
    const donationData = {
      transactionId: captureData.id,
      amount: captureData.purchase_units[0].amount.value,
      currency: captureData.purchase_units[0].amount.currency_code,
      status: captureData.status,
      payerEmail: captureData.payer?.email_address,
      payerName: `${captureData.payer?.name?.given_name || ''} ${captureData.payer?.name?.surname || ''}`.trim(),
      message,
      isAnonymous,
      createdAt: new Date().toISOString(),
    };

    console.log('[v0] Donation captured:', donationData);

    // TODO: Save to MongoDB via your backend API
    // await fetch('http://localhost:4000/api/donations', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(donationData),
    // });

    return NextResponse.json({ 
      success: true, 
      donation: donationData 
    });
  } catch (error) {
    console.error('[v0] Error capturing PayPal order:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
