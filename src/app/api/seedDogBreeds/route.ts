import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { NextRequest, NextResponse } from 'next/server';
import { firebaseConfig } from "@/firebase/config";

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
  {
    id: "german_shepherd",
    name: "German Shepherd",
    size: "Large",
    category: "Herding",
    sentences: [
      "German Shepherds are renowned for their courage, loyalty, and intelligence.",
      "They are a top choice for police, military, and service work.",
      "This breed is highly active and requires regular physical and mental exercise.",
      "Proper socialization is crucial to prevent over-guarding or territorial behavior.",
      "They can be aloof with strangers but are devoted to their families.",
      "Hip and elbow dysplasia are significant health concerns for the breed.",
      "They have a double coat that sheds year-round.",
      "German Shepherds are versatile and excel in various dog sports.",
      "They are eager to learn and respond well to consistent training.",
      "A bored German Shepherd can become destructive."
    ]
  },
  {
    id: "french_bulldog",
    name: "French Bulldog",
    size: "Small",
    category: "Non-Sporting",
    sentences: [
      "French Bulldogs are known for their affectionate, easygoing nature.",
      "Their bat-like ears are a trademark feature of the breed.",
      "They are adaptable and well-suited for apartment living.",
      "Frenchies are not very active but require short daily walks.",
      "They are prone to breathing problems due to their brachycephalic (flat) face.",
      "This breed cannot tolerate extreme heat and must be kept cool.",
      "French Bulldogs make excellent, comical companions.",
      "They are generally good with children and other pets.",
      "They can be stubborn, making training a lesson in patience.",
      "Skin allergies are a common health issue for this breed."
    ]
  },
  {
    id: "bulldog",
    name: "Bulldog",
    size: "Medium",
    category: "Non-Sporting",
    sentences: [
      "Bulldogs are famous for their loose, wrinkled skin and pushed-in nose.",
      "They have a calm, courageous, and friendly demeanor.",
      "This breed is a symbol of tenacity and determination.",
      "Bulldogs are low-endurance dogs that enjoy short walks and long naps.",
      "Their short snouts make them susceptible to overheating.",
      "They require regular cleaning of their facial wrinkles to prevent skin infections.",
      "Bulldogs are known to be gentle and patient with children.",
      "They can be prone to several health issues, including hip dysplasia and respiratory problems.",
      "Despite their sour expression, they are incredibly sweet-natured.",
      "They are loyal companions that form strong bonds with their families."
    ]
  },
  {
    id: "poodle",
    name: "Poodle",
    size: "Varies (Standard, Miniature, Toy)",
    category: "Non-Sporting",
    sentences: [
      "Poodles are exceptionally intelligent and highly trainable dogs.",
      "They come in three sizes: Standard, Miniature, and Toy.",
      "Their hypoallergenic coat sheds very little, making them great for allergy sufferers.",
      "Poodles require professional grooming every 4-6 weeks to prevent matting.",
      "Originally bred as water retrievers, they are excellent swimmers.",
      "They excel in various dog sports, including agility, obedience, and tracking.",
      "Poodles are proud, graceful, and good-natured companions.",
      "They can be prone to certain genetic conditions like Addison's disease and bloat.",
      "This breed is known for its long lifespan across all sizes.",
      "Poodles thrive on being a part of all family activities."
    ]
  },
  {
    id: "beagle",
    name: "Beagle",
    size: "Small",
    category: "Hound",
    sentences: [
      "Beagles are friendly, curious, and merry hounds.",
      "They are driven by their powerful sense of smell.",
      "Their noses often lead them into trouble if they are not on a leash.",
      "Beagles have a distinctive baying bark.",
      "They were bred for hunting hare, a sport known as beagling.",
      "This breed is excellent with children and other dogs.",
      "Beagles can be stubborn and require creative, patient training.",
      "They have a high food drive and are prone to obesity.",
      "Their cheerful nature makes them a popular family pet.",
      "A securely fenced yard is a necessity for a Beagle."
    ]
  },
  {
    id: "rottweiler",
    name: "Rottweiler",
    size: "Large",
    category: "Working",
    sentences: [
      "Rottweilers are loyal, loving, and confident guardians.",
      "They were originally bred to drive cattle and pull carts.",
      "This breed is a calm and courageous dog with a self-assured aloofness.",
      "Early and consistent training and socialization are essential.",
      "Rottweilers are powerful dogs that require experienced owners.",
      "They are devoted to their families and can be playful and silly at home.",
      "Hip dysplasia and certain cancers are health concerns for the breed.",
      "They need a job to do, whether it's obedience training or just being a family watchdog.",
      "A well-bred Rottweiler is a reliable and gentle companion.",
      "Their protective instincts require careful management."
    ]
  },
  {
    id: "dachshund",
    name: "Dachshund",
    size: "Small",
    category: "Hound",
    sentences: [
      "Dachshunds are known for their long bodies and short legs.",
      "They are brave, playful, and sometimes stubborn little dogs.",
      "Originally bred in Germany to hunt badgers, their name means 'badger dog'.",
      "They come in two sizes and three coat types: smooth, wirehaired, and longhaired.",
      "Back problems (IVDD) are a significant concern for this breed.",
      "It's important to support their back and prevent them from jumping off furniture.",
      "Dachshunds are clever dogs with a big-dog bark.",
      "They are loyal companions and make surprisingly good watchdogs.",
      "Their bold nature can sometimes get them into trouble with larger dogs.",
      "House-training can sometimes be a challenge with this breed."
    ]
  },
  {
    id: "siberian_husky",
    name: "Siberian Husky",
    size: "Medium",
    category: "Working",
    sentences: [
      "Siberian Huskies are famous for their striking blue or multi-colored eyes.",
      "They are energetic, athletic dogs bred for sled pulling.",
      "Huskies are known escape artists and require a secure enclosure.",
      "They have a thick double coat that protects them in cold weather but sheds profusely.",
      "This breed is friendly and gentle, but also independent and mischievous.",
      "They have a high prey drive and may not be suitable for homes with small animals.",
      "Huskies are not typically big barkers, but they are known to howl.",
      "They require a great deal of exercise to prevent boredom and destructive behavior.",
      "Their pack-oriented nature means they enjoy the company of people and other dogs.",
      "Huskies are generally healthy but can be prone to eye conditions."
    ]
  }
];

export async function GET(req: NextRequest) {
  try {
    const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    const db = getFirestore(app);
    
    for (const breed of breeds) {
      await setDoc(doc(db, "dogBreeds", breed.id), breed);
    }
    return NextResponse.json({ status: "ok", message: "Dog breeds seeded" });
  } catch (e: any) {
    return NextResponse.json({ status: "error", error: e.message }, { status: 500 });
  }
}
