import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export async function GET(req: NextRequest, { params }: { params: { deviceId: string } }) {
  try {
    const { deviceId } = await params;
    
    if (!deviceId) {
      return NextResponse.json({ error: 'deviceId required' }, { status: 400 });
    }

    const deviceSnap = await getDoc(doc(db, 'devices', deviceId));

    if (!deviceSnap.exists()) {
      return NextResponse.json({ error: 'Device not registered' }, { status: 404 });
    }

    return NextResponse.json({ device: deviceSnap.data() });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
