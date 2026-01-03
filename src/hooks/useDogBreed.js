
'use client';
import { useEffect, useState } from "react";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { initializeFirebase } from "@/firebase";

export function useDogBreed(id) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
        setData(null);
        setLoading(false);
        setError(null);
        return;
    }

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const { firestore } = initializeFirebase();
        const snap = await getDoc(doc(firestore, "dogBreeds", id));
        if (snap.exists()) {
          setData(snap.data());
        } else {
          setData(null);
        }
      } catch (e) {
        setError(e);
        console.error("Error fetching dog breed:", e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  return { data, loading, error };
}
