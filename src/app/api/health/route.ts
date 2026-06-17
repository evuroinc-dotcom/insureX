import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: "EVURO ScooperAPI online",
    domain: "insurechimepets.com",
    ts: Date.now()
  });
}
