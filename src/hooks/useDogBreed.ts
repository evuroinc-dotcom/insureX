'use client';
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { DogBreed } from "@/lib/definitions";

export function useDogBreed(id: string | null | undefined) {
  const [data, setData] = useState<DogBreed | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const firestore = useFirestore();

  useEffect(() => {
    if (!id || !firestore) {
        setData(null);
        setLoading(false);
        setError(null);
        return;
    }

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const snap = await getDoc(doc(firestore, "dogBreeds", id as string));
        if (snap.exists()) {
          setData(snap.data() as DogBreed);
        } else {
          setData(null);
        }
      } catch (e: any) {
        setError(e);
        console.error("Error fetching dog breed:", e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id, firestore]);

  return { data, loading, error };
}
