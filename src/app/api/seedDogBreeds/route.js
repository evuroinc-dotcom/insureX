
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
  },
  {
    id: "boxer",
    name: "Boxer",
    size: "Large",
    category: "Working",
    sentences: [
        "Boxers are playful, energetic, and fun-loving dogs.",
        "They are known for standing on their hind legs and 'boxing' with their front paws.",
        "This breed is patient and protective with children.",
        "Boxers are intelligent but can have a mischievous streak.",
        "They require plenty of exercise to stay happy and well-behaved.",
        "The breed is prone to certain health issues, including cancers and heart conditions.",
        "Their short coat is easy to care for.",
        "Boxers are loyal companions that form tight bonds with their families.",
        "Early socialization is important to ensure they are well-mannered.",
        "They have a goofy, clownish personality that lasts a lifetime."
    ]
  },
  {
    id: "great_dane",
    name: "Great Dane",
    size: "Giant",
    category: "Working",
    sentences: [
        "Great Danes are known as the 'Apollo of dogs' for their noble appearance.",
        "Despite their size, they are gentle giants and sweet-natured companions.",
        "They need a surprising amount of exercise for their size.",
        "The breed's lifespan is unfortunately shorter than many other breeds.",
        "Bloat is a serious, life-threatening condition common in Great Danes.",
        "They are patient with children but their size requires supervision.",
        "Training and socialization should start early to manage their giant stature.",
        "They consider themselves lap dogs, despite weighing over 100 pounds.",
        "Their short coat is easy to maintain with regular brushing.",
        "A Great Dane is a friendly and dependable family member."
    ]
  },
  {
    id: "doberman_pinscher",
    name: "Doberman Pinscher",
    size: "Large",
    category: "Working",
    sentences: [
        "Dobermans are sleek, powerful dogs known for their intelligence and loyalty.",
        "They are one of the world's finest protection dogs.",
        "This breed is fearless, alert, and obedient.",
        "Dobermans require a strong leader and consistent training.",
        "They are highly energetic and need vigorous daily exercise.",
        "The breed can be prone to bloat and heart conditions like DCM.",
        "A well-socialized Doberman can be a gentle family companion.",
        "Their short coat requires minimal grooming.",
        "They excel in police work, military service, and dog sports.",
        "The modern Doberman is less aggressive than its ancestors but remains a capable guardian."
    ]
  },
  {
    id: "australian_shepherd",
    name: "Australian Shepherd",
    size: "Medium",
    category: "Herding",
    sentences: [
        "Australian Shepherds are highly intelligent and work-oriented dogs.",
        "Despite their name, they were developed in the American West.",
        "Aussies have a strong herding instinct and may try to 'herd' children or other pets.",
        "They have a striking appearance, often with multi-colored eyes and a merle coat.",
        "This breed is extremely energetic and needs a job to do.",
        "They excel at dog sports like agility, flyball, and herding trials.",
        "Aussies are loyal and eager to please, making them highly trainable.",
        "Their double coat requires regular brushing to prevent matting.",
        "They can be reserved with strangers.",
        "This breed is a devoted companion for active owners."
    ]
  },
  {
    id: "shih_tzu",
    name: "Shih Tzu",
    size: "Small",
    category: "Toy",
    sentences: [
        "Shih Tzus are charming, outgoing, and affectionate lap dogs.",
        "Their name means 'lion dog' and they were bred for Chinese royalty.",
        "They are known for their long, flowing double coat.",
        "Daily grooming is necessary to keep their coat free of tangles.",
        "Shih Tzus are happy and adaptable, well-suited for apartment life.",
        "They are friendly and get along well with people of all ages and other pets.",
        "Their short snout can make them prone to breathing issues.",
        "House-training a Shih Tzu can require patience and consistency.",
        "They are bred to be companions and thrive on human attention.",
        "Dental problems are common in this breed due to their small mouths."
    ]
  },
  {
    id: "cavalier_king_charles_spaniel",
    name: "Cavalier King Charles Spaniel",
    size: "Small",
    category: "Toy",
    sentences: [
        "Cavaliers are affectionate, gentle, and eager-to-please companions.",
        "They are the epitome of a 'lap dog' and love to be with their people.",
        "This breed is good with children and other animals.",
        "They have a sweet, melting expression with large, round eyes.",
        "Cavaliers are athletic and enjoy walks and playtime.",
        "They are prone to serious genetic health problems, including a heart condition called MVD.",
        "Their silky coat requires regular brushing.",
        "Cavaliers are adaptable and do well in a variety of living situations.",
        "They are not good kennel dogs and need to live inside with their family.",
        "This breed combines the best traits of toy breeds and sporting spaniels."
    ]
  },
  {
    id: "yorkshire_terrier",
    name: "Yorkshire Terrier",
    size: "Small",
    category: "Toy",
    sentences: [
        "Yorkshire Terriers are small in size but big in personality.",
        "They have a long, silky, floor-length coat that is more like human hair.",
        "Yorkies are brave, determined, and sometimes bossy.",
        "Their coat requires significant grooming if kept long.",
        "They make feisty but loving companions.",
        "Despite their size, they are true terriers at heart: tenacious and courageous.",
        "Yorkies are well-suited for apartment living.",
        "They can be prone to dental issues and a collapsing trachea.",
        "They are often unaware of their small size and may challenge larger dogs.",
        "Yorkies are popular city pets, known for their compact size and big-city attitude."
    ]
  },
  {
    id: "pomeranian",
    name: "Pomeranian",
    size: "Small",
    category: "Toy",
    sentences: [
        "Pomeranians are lively, bold, and inquisitive little dogs.",
        "They are recognizable by their profuse double coat and foxy face.",
        "Poms are intelligent and eager to learn, but can have a stubborn streak.",
        "They are excellent watchdogs with a loud, commanding bark.",
        "Their thick coat requires regular brushing to prevent matting.",
        "Pomeranians are active dogs that enjoy walks and playtime.",
        "They can be prone to a condition called luxating patella.",
        "Poms are generally good with other pets but should be supervised.",
        "They are loyal and affectionate with their families.",
        "Their small size makes them fragile and not ideal for homes with very young children."
    ]
  },
  {
    id: "chihuahua",
    name: "Chihuahua",
    size: "Small",
    category: "Toy",
    sentences: [
        "Chihuahuas are tiny dogs with huge personalities.",
        "They are known for their loyalty and charm.",
        "The breed is named after the Mexican state of Chihuahua.",
        "They can be either smooth-coated or long-coated.",
        "Chihuahuas are alert and make excellent 'purse dogs' and watchdogs.",
        "They often form a close bond with one person.",
        "This breed can be reserved with strangers.",
        "They are sensitive to cold and require protection in cool weather.",
        "Training and socialization are important to prevent them from becoming fearful.",
        "Despite their small size, they have a big-dog attitude."
    ]
  },
  {
    id: "boston_terrier",
    name: "Boston Terrier",
    size: "Small",
    category: "Non-Sporting",
    sentences: [
        "The Boston Terrier is known as 'The American Gentleman'.",
        "They are friendly, bright, and amusing dogs.",
        "Their tuxedo-like coat gives them a dapper appearance.",
        "Bostons are good-natured and get along well with people, children, and other pets.",
        "They are a brachycephalic breed and can be prone to breathing difficulties.",
        "Their large, prominent eyes are a hallmark of the breed.",
        "They are adaptable and do well in cities.",
        "Bostons are intelligent and learn quickly, but can be stubborn.",
        "Their short coat is easy to care for.",
        "They are lively companions that enjoy being part of the family."
    ]
  },
  {
    id: "shetland_sheepdog",
    name: "Shetland Sheepdog",
    size: "Small",
    category: "Herding",
    sentences: [
        "Shetland Sheepdogs, or 'Shelties,' look like miniature Collies.",
        "They are bright, playful, and energetic herding dogs.",
        "Shelties are exceptionally intelligent and eager to please.",
        "They excel at obedience, agility, and herding.",
        "This breed is known for its beautiful, profuse double coat.",
        "Regular grooming is necessary to maintain their coat.",
        "Shelties are sensitive and thrive in a positive, gentle environment.",
        "They are loyal and affectionate with their families but can be reserved with strangers.",
        "They are known to be vocal and have a tendency to bark.",
        "Shelties are devoted companions for families with an active lifestyle."
    ]
  },
  {
    id: "havanese",
    name: "Havanese",
    size: "Small",
    category: "Toy",
    sentences: [
        "The Havanese is the national dog of Cuba.",
        "They are cheerful, intelligent, and sociable companions.",
        "Their long, silky coat is hypoallergenic but requires daily grooming.",
        "Havanese are 'Velcro dogs' that stick closely to their owner's side.",
        "They are natural clowns and love to entertain their families.",
        "This breed is adaptable and does well in any type of home.",
        "They are good with children and other pets.",
        "Havanese are trainable and excel at learning tricks and commands.",
        "Separation anxiety can be an issue if they are left alone for too long.",
        "They are sturdy for a toy breed and enjoy a good play session."
    ]
  },
  {
    id: "bernese_mountain_dog",
    name: "Bernese Mountain Dog",
    size: "Giant",
    category: "Working",
    sentences: [
        "Bernese Mountain Dogs are good-natured, calm, and strong.",
        "They are easily recognized by their tri-colored coat.",
        "Originally from Switzerland, they were bred as all-purpose farm dogs.",
        "Berners are sweet and affectionate with their families.",
        "They are generally good with children and other pets.",
        "The breed has a shorter lifespan, often due to a high rate of cancer.",
        "They have a thick double coat and shed heavily.",
        "Bernese Mountain Dogs are intelligent and eager to please, but can be slow to mature.",
        "They thrive in cold weather.",
        "Despite their size, they are sensitive dogs that need to be part of the family."
    ]
  },
  {
    id: "pug",
    name: "Pug",
    size: "Small",
    category: "Toy",
    sentences: [
        "Pugs are known for their motto 'multum in parvo' (a lot in a little).",
        "They have a charming, mischievous, and loving personality.",
        "Their large, round head, big eyes, and wrinkled brow are their signature features.",
        "Pugs are sociable and thrive on human companionship.",
        "They are a brachycephalic breed and cannot tolerate high heat or humidity.",
        "Pugs live to eat and are prone to obesity.",
        "They are clowns at heart with a great sense of humor.",
        "Their short coat is easy to maintain, but they shed surprisingly a lot.",
        "Pugs are ideal house dogs, happy in the city or the country.",
        "They are generally healthy but can have breathing and eye problems."
    ]
  },
  {
    id: "maltese",
    name: "Maltese",
    size: "Small",
    category: "Toy",
    sentences: [
        "The Maltese is a gentle and playful toy dog.",
        "They are known for their long, silky, pure-white hair.",
        "This ancient breed has been a companion for centuries.",
        "Maltese are fearless and make surprisingly good alert dogs.",
        "Their coat is non-shedding but requires daily grooming to prevent mats.",
        "They are charming and can be mischievous.",
        "Maltese are well-suited for apartment living and do not require a lot of outdoor exercise.",
        "They can be difficult to house-train.",
        "They thrive on being with their people and can suffer from separation anxiety.",
        "Despite their delicate appearance, they are hardy and have a long lifespan."
    ]
  },
  {
    id: "shiba_inu",
    name: "Shiba Inu",
    size: "Small",
    category: "Non-Sporting",
    sentences: [
        "The Shiba Inu is an ancient Japanese breed, once used for hunting.",
        "They are known for their spirited personality, small upright ears, and cat-like agility.",
        "Shibas are independent, intelligent, and have a strong prey drive.",
        "They are famously clean and often groom themselves like cats.",
        "A Shiba's scream is a unique, high-pitched vocalization used when they are unhappy.",
        "They can be aloof with strangers but are loyal and affectionate with their family.",
        "Training can be a challenge due to their independent nature.",
        "They require a secure yard as they are skilled escape artists.",
        "Their thick double coat sheds heavily twice a year.",
        "Socialization from a young age is crucial for this breed."
    ]
  },
  {
    id: "weimaraner",
    name: "Weimaraner",
    size: "Large",
    category: "Sporting",
    sentences: [
        "The Weimaraner is known as the 'Gray Ghost' for its unique silvery coat and eyes.",
        "They are friendly, fearless, and obedient sporting dogs.",
        "Bred for hunting large game, they have incredible stamina and energy.",
        "Weimaraners require vigorous daily exercise to be well-behaved.",
        "They are intelligent and trainable, but can be rambunctious.",
        "This breed forms a very strong bond with its family and can suffer from separation anxiety.",
        "Their short coat is easy to groom.",
        "They are good with children, but their boisterous nature can overwhelm toddlers.",
        "Bloat is a serious health concern for Weimaraners.",
        "A Weimaraner is not a dog for a casual owner; they need a commitment to training and exercise."
    ]
},
{
    id: "border_collie",
    name: "Border Collie",
    size: "Medium",
    category: "Herding",
    sentences: [
        "Border Collies are widely considered the most intelligent dog breed.",
        "They are workaholics that possess a legendary herding instinct.",
        "This breed has boundless energy and requires a tremendous amount of exercise.",
        "A Border Collie without a job to do will invent one, often to their owner's dismay.",
        "They excel at nearly every canine sport, from agility to dock diving.",
        "Their intense 'herding eye' is a hallmark of the breed.",
        "They are highly trainable but their intelligence can be a challenge for novice owners.",
        "Border Collies form close bonds with their families.",
        "They can be prone to hip dysplasia and epilepsy.",
        "This breed is best suited for an active, experienced owner."
    ]
},
{
    id: "bichon_frise",
    name: "Bichon Frise",
    size: "Small",
    category: "Non-Sporting",
    sentences: [
        "The Bichon Frise is a cheerful, small dog with a love of mischief.",
        "They are known for their white, powder-puff coat.",
        "Bichons are hypoallergenic and shed very little.",
        "Their coat requires daily brushing and professional grooming.",
        "This breed is playful, curious, and peppy.",
        "Bichons are sociable and get along well with children and other pets.",
        "They are intelligent and can be trained, but house-training can be difficult.",
        "Separation anxiety can be a real problem for this companion breed.",
        "They are prone to skin allergies and dental problems.",
        "The Bichon's charismatic personality makes them a popular pet."
    ]
},
{
    id: "cocker_spaniel",
    name: "Cocker Spaniel",
    size: "Medium",
    category: "Sporting",
    sentences: [
        "Cocker Spaniels are known for their big, dark eyes and merry disposition.",
        "They are the smallest member of the AKC Sporting Group.",
        "Their beautiful, silky coat requires significant grooming.",
        "Cockers are gentle, smart, and happy dogs.",
        "They are good with children and eager to please their families.",
        "This breed is sensitive and responds best to gentle training.",
        "They can be prone to ear infections due to their long, floppy ears.",
        "Cocker Spaniels enjoy being part of all family activities.",
        "There are two varieties: the American Cocker and the English Cocker.",
        "They thrive on companionship and don't like to be left alone."
    ]
},
{
    id: "akita",
    name: "Akita",
    size: "Large",
    category: "Working",
    sentences: [
        "Akitas are a large and powerful Japanese breed.",
        "They are known for their courage, dignity, and profound loyalty.",
        "The famous Hachiko was an Akita who waited for his owner for years.",
        "Akitas are wary of strangers and can be territorial.",
        "They can be aggressive towards other dogs, especially of the same sex.",
        "Early and intensive socialization is a must for this breed.",
        "Akitas are quiet dogs, not known for nuisance barking.",
        "They have a thick double coat that sheds heavily.",
        "This breed requires a confident, experienced owner.",
        "Akitas are fastidiously clean and groom themselves like a cat."
    ]
},
{
    id: "st_bernard",
    name: "St. Bernard",
    size: "Giant",
    category: "Working",
    sentences: [
        "The St. Bernard is a famous and lovable giant.",
        "They were originally bred by monks in the Swiss Alps for rescue work.",
        "St. Bernards are patient, watchful, and gentle with children.",
        "They are known for being 'nanny dogs' due to their care with the family's young.",
        "This breed drools a lot.",
        "Their massive size requires a home with plenty of space.",
        "They can have either a short or long coat, both of which shed heavily.",
        "St. Bernards are powerful but not overly energetic; moderate exercise is sufficient.",
        "Like many giant breeds, they have a shorter lifespan.",
        "Their calm and friendly nature makes them a wonderful family companion."
    ]
},
{
    id: "basset_hound",
    name: "Basset Hound",
    size: "Medium",
    category: "Hound",
    sentences: [
        "Basset Hounds are easily recognized by their long, droopy ears and sad-looking eyes.",
        "They are charming, patient, and low-key dogs.",
        "Bred for hunting, they have an amazing sense of smell, second only to the Bloodhound.",
        "Their long ears help to sweep scent up towards their nose.",
        "Bassets are stubborn and can be difficult to train.",
        "They have a loud, ringing bark.",
        "This breed is good-natured with children and other pets.",
        "They are prone to obesity and ear infections.",
        "Basset Hounds are not high-energy dogs but do enjoy a leisurely walk.",
        "Their loyalty and comical nature endear them to many."
    ]
},
{
    id: "west_highland_white_terrier",
    name: "West Highland White Terrier",
    size: "Small",
    category: "Terrier",
    sentences: [
        "Westies are small, sturdy terriers with a big-dog attitude.",
        "They are known for their bright white coat and bold personality.",
        "Westies are confident, charming, and highly entertaining.",
        "They possess a classic terrier independence and can be mischievous.",
        "This breed is active and loves a good walk or play session.",
        "Their coarse white coat is relatively easy to maintain.",
        "Westies can be prone to skin allergies.",
        "They are alert and make good watchdogs.",
        "Training can be a challenge, but they are smart dogs.",
        "A Westie is a loyal and amusing companion."
    ]
},
{
    id: "miniature_schnauzer",
    name: "Miniature Schnauzer",
    size: "Small",
    category: "Terrier",
    sentences: [
        "Miniature Schnauzers are sturdy, outgoing, and friendly little dogs.",
        "They are characterized by their bushy beard and eyebrows.",
        "This breed is intelligent, easy to train, and eager to please.",
        "Schnauzers are excellent watchdogs and will alert their family to strangers.",
        "They have a wiry coat that sheds very little.",
        "Regular grooming, including clipping or hand-stripping, is required.",
        "They are energetic and enjoy regular exercise.",
        "Miniature Schnauzers are generally healthy but can be prone to pancreatitis.",
        "They get along well with children and other pets.",
        "Their fearless and feisty nature is typical of the terrier group."
    ]
},
{
    id: "newfoundland",
    name: "Newfoundland",
    size: "Giant",
    category: "Working",
    sentences: [
        "Newfoundlands are sweet-tempered giants known as 'Nature's Babysitter.'",
        "They are famous for their calm, patient, and docile nature.",
        "Bred as water rescue dogs, they are natural swimmers with webbed feet.",
        "Newfies have a massive head and a heavy, water-resistant coat.",
        "They drool significantly and are heavy shedders.",
        "This breed is famously good with children.",
        "Despite their size, they are not high-energy and require moderate exercise.",
        "They are devoted and loyal companions.",
        "Like many giant breeds, they are prone to hip dysplasia and heart conditions.",
        "A Newfoundland's place is in a spacious home with a loving family."
    ]
},
{
    id: "collie",
    name: "Collie",
    size: "Large",
    category: "Herding",
    sentences: [
        "The Collie, immortalized by 'Lassie,' is a graceful and devoted breed.",
        "They come in two coat varieties: Rough (long-haired) and Smooth (short-haired).",
        "Collies are famously devoted to children and make excellent family pets.",
        "They are intelligent, sensitive, and easy to train.",
        "This breed requires regular exercise but is not overly demanding.",
        "Their long, full coat (in the Rough variety) needs weekly brushing.",
        "Collies are generally quiet dogs but will bark to alert the family.",
        "They can be prone to a genetic eye anomaly.",
        "Collies are athletic and excel in herding and agility.",
        "Their loyalty and gentle nature are their defining characteristics."
    ]
},
{
    id: "bloodhound",
    name: "Bloodhound",
    size: "Large",
    category: "Hound",
    sentences: [
        "The Bloodhound is famous for having the best sense of smell in the canine world.",
        "Their tracking abilities are so reliable that their findings are admissible in a court of law.",
        "They are known for their long, wrinkled face and droopy ears and eyes.",
        "Bloodhounds are gentle, patient, and noble dogs.",
        "They are determined and single-minded when following a scent.",
        "This breed is known for its loud, melodious bay.",
        "Their ears and facial wrinkles need regular cleaning to prevent infections.",
        "Bloodhounds are independent and can be a challenge to train for anything other than tracking.",
        "They are good-natured with children and other pets.",
        "This breed requires a secure fence, as their nose will always lead them astray."
    ]
},
{
    id: "rhodesian_ridgeback",
    name: "Rhodesian Ridgeback",
    size: "Large",
    category: "Hound",
    sentences: [
        "The Rhodesian Ridgeback is famous for the ridge of hair running along its back.",
        "They were bred in Africa to hunt lions.",
        "Ridgebacks are strong, athletic, and independent-minded.",
        "They are dignified and can be aloof with strangers.",
        "This breed is loyal and affectionate with its family.",
        "They require a good amount of exercise and a job to do.",
        "Early socialization and training are crucial for this powerful breed.",
        "They have a short, low-maintenance coat.",
        "A Ridgeback needs an experienced owner who can be a firm but fair leader.",
        "They are sensitive dogs that do not respond well to harsh training methods."
    ]
},
{
    id: "dalmatian",
    name: "Dalmatian",
    size: "Large",
    category: "Non-Sporting",
    sentences: [
        "Dalmatians are instantly recognizable by their unique spotted coat.",
        "Puppies are born pure white, and the spots develop later.",
        "Historically, they served as coach dogs, running alongside horse-drawn carriages.",
        "Dalmatians are high-energy dogs with great stamina.",
        "They require a lot of daily exercise to prevent hyperactivity.",
        "This breed can be dignified and aloof with strangers.",
        "Dalmatians are prone to a high incidence of deafness.",
        "A special diet is often required to prevent the formation of urinary stones.",
        "They are smart and trainable but can be independent.",
        "With enough exercise, they are playful and loyal companions."
    ]
},
{
    id: "australian_cattle_dog",
    name: "Australian Cattle Dog",
    size: "Medium",
    category: "Herding",
    sentences: [
        "The Australian Cattle Dog is a tough, hard-working herding dog.",
        "They are also known as Blue Heelers or Queensland Heelers.",
        "This breed is highly intelligent, alert, and wary of strangers.",
        "They have immense energy and a drive to work.",
        "Cattle Dogs are fiercely loyal and protective of their family.",
        "They are known to nip at the heels of livestock (and sometimes people) to herd them.",
        "A Cattle Dog needs a job or a sport to keep them occupied.",
        "They are extremely resilient and have a high tolerance for pain.",
        "This breed is not suited for apartment living or inactive owners.",
        "Their intelligence and independence can make them a challenge to train."
    ]
},
{
    id: "vizsla",
    name: "Vizsla",
    size: "Medium",
    category: "Sporting",
    sentences: [
        "The Vizsla is a versatile, red-coated gundog from Hungary.",
        "They are known as 'Velcro Vizslas' for their tendency to stick close to their owners.",
        "This breed is gentle-mannered, affectionate, and sensitive.",
        "Vizslas have a great deal of energy and need vigorous daily exercise.",
        "They are excellent jogging or biking partners.",
        "Their short, sleek coat is very easy to groom.",
        "A Vizsla does not do well if left alone for long periods.",
        "They are intelligent and trainable, excelling in many dog sports.",
        "This breed is a superb family companion for an active family.",
        "They are natural hunters with a strong pointing and retrieving instinct."
    ]
},
{
    id: "japanese_chin",
    name: "Japanese Chin",
    size: "Small",
    category: "Toy",
    sentences: [
        "The Japanese Chin is a charming and aristocratic toy breed.",
        "They have a distinctly Oriental expression and a cat-like nature.",
        "Chins are known for climbing on furniture and washing their faces with their paws.",
        "This breed is quiet, sensitive, and devoted to its owner.",
        "They are companions for indoors and do not need a lot of exercise.",
        "Their long, silky coat requires regular brushing.",
        "The Chin has a short muzzle and can be prone to breathing problems.",
        "They are intelligent and can learn tricks, but have a stubborn side.",
        "This breed is a lover, not a fighter.",
        "A Japanese Chin is a graceful and amusing companion for a quiet home."
    ]
},
{
    id: "samoyed",
    name: "Samoyed",
    size: "Medium",
    category: "Working",
    sentences: [
        "The Samoyed is known for its beautiful, thick white coat and 'Sammy smile'.",
        "They are gentle, friendly, and adaptable dogs.",
        "Originally bred for herding reindeer and pulling sleds in Siberia.",
        "Their upturned mouth corners prevent drool from freezing on their face.",
        "Samoyeds are very social and need to be part of the family.",
        "They have a 'talking' tendency and are known for their vocalizations.",
        "Their double coat sheds heavily and requires frequent grooming.",
        "This breed is active and enjoys cold weather.",
        "They are intelligent but can be mischievous.",
        "Samoyeds are friendly with everyone, so they don't make the best guard dogs."
    ]
},
{
    id: "whippet",
    name: "Whippet",
    size: "Medium",
    category: "Hound",
    sentences: [
        "The Whippet is a sighthound that looks like a miniature Greyhound.",
        "They are quiet, gentle, and elegant dogs.",
        "Whippets are the fastest domesticated animal of their weight, capable of reaching 35 mph.",
        "They are 'couch potatoes' indoors, enjoying long naps in soft places.",
        "This breed requires short bursts of intense exercise in a securely fenced area.",
        "They have a high prey drive and will chase small animals.",
        "Their short, smooth coat is very easy to maintain.",
        "Whippets are sensitive and do not respond to harsh training.",
        "They are generally not barkers.",
        "A Whippet is a loving and low-maintenance companion for a relatively quiet home."
    ]
},
{
    id: "great_pyrenees",
    name: "Great Pyrenees",
    size: "Giant",
    category: "Working",
    sentences: [
        "The Great Pyrenees is a majestic, white-coated guardian of livestock.",
        "They are known for their calm, patient, and gentle nature.",
        "Bred to be independent thinkers, they can be stubborn to train.",
        "Pyrs are nocturnal and will often bark at night to ward off predators.",
        "They are devoted to their family but can be wary of strangers.",
        "Their thick, weather-resistant double coat requires regular brushing.",
        "This breed is not suited for hot climates.",
        "They possess a unique 'double dewclaw' on their rear legs.",
        "A Great Pyrenees needs a job to do and a large, securely fenced area.",
        "They are gentle and trustworthy with children and small animals in their flock."
    ]
},
{
    id: "chesapeake_bay_retriever",
    name: "Chesapeake Bay Retriever",
    size: "Large",
    category: "Sporting",
    sentences: [
        "The Chesapeake Bay Retriever is a powerful and rugged American original.",
        "They are known for their waterproof, wavy coat and amber eyes.",
        "Chessies were bred to retrieve waterfowl from the icy waters of the Chesapeake Bay.",
        "They are bright, sensitive, and have a happy disposition.",
        "This breed is more protective and reserved with strangers than other retrievers.",
        "They have a strong will and require a confident owner.",
        "Chessies are intensely loyal and bond closely with their family.",
        "They are powerful swimmers and love the water.",
        "Their coat has an oily texture and a distinct musky odor.",
        "A Chesapeake is a tenacious and tireless working dog and a devoted companion."
    ]
},
{
    id: "alaskan_malamute",
    name: "Alaskan Malamute",
    size: "Large",
    category: "Working",
    sentences: [
        "The Alaskan Malamute is a powerful and heavily built freighting sled dog.",
        "They are affectionate, loyal, and playful.",
        "Malamutes are pack-oriented and need a clear leader in the family.",
        "They are not one-person dogs but are loyal to the entire family pack.",
        "This breed is immensely strong and has great endurance.",
        "They have a thick double coat that requires grooming and sheds heavily.",
        "Malamutes are not suited for apartment living or hot climates.",
        "They are notoriously difficult to train due to their intelligence and independence.",
        "They have a high prey drive and can be aggressive with other dogs.",
        "A Malamute is a dignified and friendly companion for an experienced, active owner."
    ]
},
{
    id: "soft_coated_wheaten_terrier",
    name: "Soft Coated Wheaten Terrier",
    size: "Medium",
    category: "Terrier",
    sentences: [
        "Wheatens are happy, friendly, and deeply devoted dogs.",
        "They have a silky, wavy coat the color of ripening wheat.",
        "Unlike many terriers, they are less scrappy and more sociable.",
        "Their coat is low-shedding but requires daily grooming to prevent mats.",
        "Wheatens are known for their joyful 'Wheaten Greetin'.",
        "They are intelligent and moderately easy to train.",
        "This breed is good with children and other pets if raised with them.",
        "They have a good amount of energy and need daily exercise.",
        "They can be prone to protein-losing enteropathy (PLE) and nephropathy (PLN).",
        "A Wheaten is a delightful and exuberant family member."
    ]
},
{
    id: "papillon",
    name: "Papillon",
    size: "Small",
    category: "Toy",
    sentences: [
        "The Papillon is a small, friendly, and elegant toy dog.",
        "Their name means 'butterfly' in French, referring to their large, fringed ears.",
        "They are one of the smartest and most trainable of the toy breeds.",
        "Papillons are energetic and excel in agility and obedience.",
        "Despite their dainty appearance, they are hardy and love to play.",
        "Their long, silky coat is surprisingly easy to care for.",
        "They are 'do-it-all' dogs in a small package.",
        "Papillons are friendly and outgoing with people and other animals.",
        "The drop-eared variety of the breed is called the Phalene.",
        "They are happy, alert, and make a wonderful, if sometimes bossy, companion."
    ]
},
{
    id: "cardigan_welsh_corgi",
    name: "Cardigan Welsh Corgi",
    size: "Small",
    category: "Herding",
    sentences: [
        "The Cardigan Welsh Corgi is the Corgi with a tail.",
        "They are one of the oldest herding breeds, originating in Wales.",
        "Cardigans are loyal, affectionate, and even-tempered.",
        "They are sturdy, long-bodied dogs with short legs.",
        "This breed is intelligent and trainable, but can have a stubborn streak.",
        "They are good watchdogs and will bark at unfamiliar sights and sounds.",
        "Cardigans are good with children and other pets.",
        "They come in a variety of colors, including the popular blue-merle.",
        "This breed needs moderate exercise to stay in shape.",
        "A Cardigan is a dependable and loving companion with a sense of humor."
    ]
},
{
    id: "pembroke_welsh_corgi",
    name: "Pembroke Welsh Corgi",
    size: "Small",
    category: "Herding",
    sentences: [
        "The Pembroke Welsh Corgi is the Corgi without a tail (usually).",
        "They are intelligent, affectionate, and outgoing dogs.",
        "Pembrokes are a favorite breed of Queen Elizabeth II.",
        "They are low-set, strong, and athletic herding dogs.",
        "This breed is agreeable and easy to train.",
        "Pembrokes are known for their 'sploot' when they lie down.",
        "They have a big-dog bark and make excellent watchdogs.",
        "They are good with children but may try to herd them by nipping at their heels.",
        "Their thick coat sheds a great deal.",
        "A Pembroke is a bright and sensitive companion that thrives on being with its family."
    ]
},
{
    id: "irish_setter",
    name: "Irish Setter",
    size: "Large",
    category: "Sporting",
    sentences: [
        "The Irish Setter is a famously beautiful gundog with a flowing red coat.",
        "They are high-spirited, sweet-natured, and mischievous.",
        "Irish Setters are outgoing and friendly with everyone they meet.",
        "This breed is very active and requires a great deal of exercise.",
        "They are 'rollicking' companions, especially in their youth.",
        "Their stunning coat requires regular brushing to prevent tangles.",
        "Irish Setters are intelligent but can be distracted during training.",
        "They are excellent family dogs and get along well with children.",
        "This breed retains its puppy-like enthusiasm for life well into old age.",
        "An Irish Setter is a joyful and athletic addition to an active family."
    ]
},
{
    id: "staffordshire_bull_terrier",
    name: "Staffordshire Bull Terrier",
    size: "Medium",
    category: "Terrier",
    sentences: [
        "The Staffordshire Bull Terrier is a muscular, stocky, and courageous dog.",
        "They are known for their 'nanny dog' reputation with children.",
        "Staffies are affectionate, loyal, and good-natured with their families.",
        "They crave human companionship and are not suited to being left alone.",
        "This breed can be dog-aggressive if not properly socialized.",
        "They have a high pain tolerance.",
        "Staffies are energetic and enjoy vigorous play.",
        "Their short, smooth coat is easy to care for.",
        "They are tenacious and determined, which can make training a challenge.",
        "A well-bred, well-socialized Staffie is a trustworthy and loving family member."
    ]
},
{
    id: "airedale_terrier",
    name: "Airedale Terrier",
    size: "Large",
    category: "Terrier",
    sentences: [
        "The Airedale Terrier is the 'King of Terriers,' the largest of the terrier group.",
        "They are intelligent, courageous, and have a playful, comical side.",
        "Airedales were used as war dogs, police dogs, and big-game hunters.",
        "This breed is versatile and excels at many canine activities.",
        "They have a wiry, dense coat that requires regular grooming.",
        "Airedales are independent thinkers and can be stubborn.",
        "They are loyal and protective of their families.",
        "This breed has a lot of energy and needs daily exercise.",
        "Airedales are generally good with children but can be too boisterous for toddlers.",
        "They have a classic terrier prey drive."
    ]
},
{
    id: "chinese_crested",
    name: "Chinese Crested",
    size: "Small",
    category: "Toy",
    sentences: [
        "The Chinese Crested comes in two varieties: Hairless and Powderpuff.",
        "The Hairless has smooth, soft skin with tufts of hair on the head, tail, and feet.",
        "The Powderpuff has a full coat of soft, silky hair.",
        "They are playful, loving, and devoted companions.",
        "Cresteds are true lap dogs that live for their owner's affection.",
        "The Hairless variety requires skin care, including sunscreen.",
        "They are lively and can excel at agility.",
        "This breed is known to be very cuddly.",
        "They are prone to dental issues.",
        "A Chinese Crested is an elegant and entertaining companion."
    ]
},
{
    id: "italian_greyhound",
    name: "Italian Greyhound",
    size: "Small",
    category: "Toy",
    sentences: [
        "The Italian Greyhound is a miniature sighthound, a true Greyhound in miniature.",
        "They are playful, alert, affectionate, and sensitive.",
        "IGs love to run but are also content to be couch potatoes.",
        "This breed is very sensitive to cold and needs a coat in cool weather.",
        "Their legs are fine-boned and can be prone to fracture, especially when young.",
        "They can be difficult to house-train.",
        "Italian Greyhounds form a tight bond with their owners and can have separation anxiety.",
        "They have a high prey drive and must be leashed on walks.",
        "Their short coat requires minimal grooming.",
        "An IG is a charming and graceful companion for a gentle owner."
    ]
},
{
    id: "portuguese_water_dog",
    name: "Portuguese Water Dog",
    size: "Medium",
    category: "Working",
    sentences: [
        "The Portuguese Water Dog is a fun-loving and hard-working water dog.",
        "They have a hypoallergenic, single-layered coat of tight curls or waves.",
        "PWDs were bred to herd fish into nets and retrieve lost tackle.",
        "They are intelligent, trainable, and eager to please.",
        "This breed is highly energetic and needs a lot of exercise.",
        "They are robust swimmers and love all water activities.",
        "Their coat requires regular professional grooming.",
        "PWDs are loyal and amusing family companions.",
        "They are known for their 'mouthiness' and need to be taught to be gentle.",
        "Former President Obama's dogs, Bo and Sunny, were Portuguese Water Dogs."
    ]
}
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
