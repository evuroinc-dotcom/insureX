import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { NextResponse } from 'next/server';
import { firebaseConfig } from "@/firebase/config";

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

const breeds = [
  {
    id: "labrador_retriever",
    name: "Labrador Retriever",
    size: "Large",
    category: "Sporting",
    sentences: [
      "Labradors are consistently ranked among the most popular family dogs.",
      "They are friendly, outgoing, and highly trainable.",
      "Labs excel in service work, therapy, and search and rescue.",
      "They have strong retrieving instincts from their hunting origins.",
      "Obesity is a common issue due to their love of food.",
      "Hip and elbow dysplasia are notable health concerns.",
      "They require daily exercise to stay balanced.",
      "Their coat is water resistant and easy to maintain.",
      "Labs are known for gentle temperaments with children.",
      "They adapt well to both active and relaxed households."
    ]
  },
  {
    id: "golden_retriever",
    name: "Golden Retriever",
    size: "Large",
    category: "Sporting",
    sentences: [
      "Golden Retrievers are known for their warm and gentle personalities.",
      "They are highly social and thrive on human interaction.",
      "Goldens excel in therapy and emotional support roles.",
      "Their intelligence makes training straightforward.",
      "They shed heavily during seasonal changes.",
      "Cancer rates are higher in this breed than average.",
      "They require regular grooming to maintain coat health.",
      "Goldens love water and outdoor activities.",
      "They are patient with children and other pets.",
      "Their eagerness to please makes them ideal family companions."
    ]
  },
];

export async function GET(req) {
  try {
    for (const breed of breeds) {
      await setDoc(doc(db, "dogBreeds", breed.id), breed);
    }
    return NextResponse.json({ status: "ok", message: "Dog breeds seeded" });
  } catch (e) {
    return NextResponse.json({ status: "error", error: e.message }, { status: 500 });
  }
}
