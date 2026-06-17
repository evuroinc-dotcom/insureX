
import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

// Initialize Firebase for the API route
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { deviceId, uid, hydration, snr, r2, timestamp } = body;

    if (!deviceId || !uid) {
      return NextResponse.json({ error: 'deviceId and uid are required' }, { status: 400 });
    }

    const scanId = `${deviceId}_${timestamp || Date.now()}`;

    // 1. Log the raw scan biomarker data
    await setDoc(doc(db, 'scans', scanId), {
      deviceId,
      uid,
      hydration: hydration?.toString() || '0',
      snr: snr?.toString() || '0',
      r2: r2?.toString() || '0',
      timestamp: (timestamp || Date.now()).toString(),
      receivedAt: serverTimestamp(),
      source: 'scooperleash'
    });

    // 2. Update pet hydration index in real time (Stored in the user's pet subcollection for UI consistency)
    const petRef = doc(db, 'users', uid, 'pets', 'pet_1');
    await updateDoc(petRef, {
      'metrics.hydration': hydration?.toString() || '0',
      'metrics.lastScanId': scanId,
      'metrics.updatedAt': serverTimestamp(),
      'metrics.deviceId': deviceId
    });

    // 3. Trigger insurance evaluation if signal quality is high
    let insuranceSignal = 'pending';
    if (snr > 20 && r2 > 0.85) {
      insuranceSignal = 'qualified';
      await setDoc(doc(db, 'insurance_signals', uid), {
        uid,
        qualified: 'true',
        hydration: hydration?.toString(),
        deviceId,
        evaluatedAt: serverTimestamp(),
        tier: parseFloat(hydration) > 0.75 ? 'premium' : 'standard'
      });
    }

    return NextResponse.json({ ok: true, scanId, insuranceSignal }, { status: 201 });

  } catch (error: any) {
    console.error('Scan API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
