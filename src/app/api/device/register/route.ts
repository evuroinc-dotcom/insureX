import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { deviceId, uid, model, firmwareVersion } = body;

    if (!deviceId || !uid || !model) {
      return NextResponse.json({ error: 'deviceId, uid and model are required' }, { status: 400 });
    }

    // 1. Register device globally
    await setDoc(doc(db, 'devices', deviceId), {
      deviceId,
      uid,
      model,
      firmwareVersion: firmwareVersion || '1.0.0',
      registeredAt: serverTimestamp(),
      status: 'active'
    });

    // 2. Update user profile to mark scanner as connected
    const userRef = doc(db, 'users', uid);
    await setDoc(userRef, {
      scannerConnected: true,
      activeDeviceId: deviceId
    }, { merge: true });

    return NextResponse.json({ ok: true, deviceId }, { status: 201 });
  } catch (error: any) {
    console.error('Device Registration API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
