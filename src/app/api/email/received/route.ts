
import { sendApplicationReceivedEmail } from '@/lib/email';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, petName } = await req.json();
    if (!email) {
        return NextResponse.json({ error: 'Missing email' }, { status: 400 });
    }

    await sendApplicationReceivedEmail({ to: email, petName });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Received email error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
