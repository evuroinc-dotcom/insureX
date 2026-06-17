import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export async function GET(req: NextRequest, { params }: { params: { uid: string } }) {
  try {
    const { uid } = await params;
    
    if (!uid) {
      return NextResponse.json({ error: 'uid required' }, { status: 400 });
    }

    const signalSnap = await getDoc(doc(db, 'insurance_signals', uid));

    return NextResponse.json({
      uid,
      signal: signalSnap.exists() ? signalSnap.data() : null
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
