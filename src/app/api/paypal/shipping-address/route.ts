import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { address } = await req.json();

    // Support only US for this demo architecture
    const supported = !address?.countryCode || address.countryCode === 'US';

    if (!supported) {
      return NextResponse.json({
        error: 'UNSUPPORTED_SHIPPING_ADDRESS',
        message: `We don't currently ship to ${address.countryCode}.`,
      }, { status: 422 });
    }

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to validate shipping address.' }, { status: 500 });
  }
}
