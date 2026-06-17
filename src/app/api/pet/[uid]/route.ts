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

    const userRef = doc(db, 'users', uid);
    const petRef = doc(db, 'users', uid, 'pets', 'pet_1');

    const [userSnap, petSnap] = await Promise.all([
      getDoc(userRef),
      getDoc(petRef)
    ]);

    if (!userSnap.exists()) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      profile: userSnap.data(),
      pet: petSnap.exists() ? petSnap.data() : null,
      metrics: petSnap.exists() ? petSnap.data().metrics : null
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
