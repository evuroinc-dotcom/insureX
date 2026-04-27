# InsureChime Pet Insurance

This is a Next.js application for InsureChime, a modern pet insurance platform. It is built with Next.js, React, Tailwind CSS, ShadCN UI, Firebase, and Genkit for AI features.

## Getting Started

This project is developed and maintained within Firebase Studio.

### 1. Environment Variables

The application requires several environment variables to connect to external services. Ensure these are set in your local environment or Firebase App Hosting configuration.

```env
# Get your keys from https://dashboard.stripe.com/apikeys
STRIPE_SECRET_KEY=sk_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...

# Get your keys from https://cloudinary.com/console
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Get your key from https://aistudio.google.com/app/apikey
GEMINI_API_KEY=...
```

### 2. Seed the Database

The AI features rely on a knowledge base of dog breeds stored in Firestore. To populate your database, you need to run the seeding script.

While the app is running, visit:
`http://localhost:3000/api/seedDogBreeds`

You should see a success message.

### 3. Run the Development Server

Start the Next.js development server:

```bash
npm run dev
```

### 4. Custom Domain

This application is configured for `insurechimepets.com`. Ensure your Firebase Hosting or App Hosting custom domain settings are updated to match your DNS records.
