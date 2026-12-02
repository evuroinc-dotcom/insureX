# InsureChime Pet Insurance 🐾

**InsureChime** (by Evuro Inc.) is a premium, modern pet insurance platform designed for the next generation of pet parents. Built with a "Habitus-first" philosophy, it bridges traditional veterinary care with cutting-edge biomarker hardware and Web3 financial integration.

## 🌟 Key Features

- **ScooperInsight™ Integration**: Real-time health monitoring via NIR BLE hardware scanners. Track hydration and other critical biomarkers directly in your dashboard.
- **AI-Powered Symptom Checker**: empathetic, Genkit-powered analysis that combines owner observations with objective hardware data.
- **Conversational Research Agent**: A deep-knowledge AI assistant for veterinary medical insights and insurance policy expertise, supported by an internal breed knowledge base.
- **Financial Vault**: Modular funding supporting traditional Fiat (Stripe & PayPal) alongside on-chain Web3 reimbursements via Coinbase Wallet.
- **Story Vault**: A digital record for your pet's life milestones, photos, and medical history.
- **Admin Command Center**: Real-time activity terminal for monitoring global device clusters and claim settlements.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Frontend**: React 18, Tailwind CSS, ShadCN UI, Lucide Icons
- **AI**: Google Genkit (Gemini 2.5 Flash)
- **Backend/DB**: Firebase (Auth, Firestore, Analytics, Remote Config)
- **Payments**: PayPal SDK, Stripe API, Coinbase Wallet SDK (Web3)
- **Media**: Cloudinary (Image Processing)

## 🚀 Getting Started

### 1. Environment Variables

Create a `.env` file in the root directory and populate it with your keys:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...

# AI & Analytics
GEMINI_API_KEY=...

# Payments
STRIPE_SECRET_KEY=sk_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
PAYPAL_CLIENT_ID=...
PAYPAL_CLIENT_SECRET=...

# Media
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

### 2. Seed the Knowledge Base

The AI research agent relies on a seeded database of dog breeds. While the app is running, visit:
`http://localhost:3000/api/seedDogBreeds`

### 3. Development Mode

Start the development server:

```bash
npm run dev
```

For Genkit AI tracing and development:

```bash
npm run genkit:dev
```

## 💎 Brand Guidelines

InsureChime follows a strict, ultra-premium design language:
- **CEO Signature**: All headers must feature the "Maximus Seneca, CEO" signature standardized at **7px** with light-weight, high-tracking typography (`tracking-[0.25em]`).
- **Typography**: Primary font is Montserrat (Headlines) and Inter (Body).
- **Color Palette**: Sophisticated primary oranges (HSL 24.6 95% 53.1%) and accent yellows.

---
© 2025 Evuro Inc. | Designed by Maximuseneca
