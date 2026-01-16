# InsureChime Pet Insurance

This is a Next.js application for InsureChime, a modern pet insurance platform. It's built with Next.js, React, Tailwind CSS, ShadCN UI, Firebase, and Genkit for AI features.

## Getting Started in a Codespace

This project is optimized for development environments like GitHub Codespaces. The setup is automated, but requires a few manual steps after launch.

### 1. Initial Setup (Automated)

Upon launching the Codespace, dependencies will be installed automatically via `npm install`. The required ports for the Next.js app (3000) and Genkit AI server (4000) will also be forwarded.

### 2. Environment Variables

The application requires several environment variables to connect to external services.

1.  Create a new file for your local environment variables:
    ```bash
    cp .env.example .env.local
    ```
2.  Open `.env.local` and fill in the values for each service (Stripe, Cloudinary, Google AI). You will need to get these API keys from their respective websites.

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

### 3. Seed the Database

The AI features rely on a knowledge base of dog breeds stored in Firestore. To populate your database, you need to run the seeding script.

While the app is running, open a new terminal in your Codespace and run the following command:

```bash
curl -X GET http://localhost:3000/api/seedDogBreeds
```

Or, simply visit `http://localhost:3000/api/seedDogBreeds` in your browser. You should see a success message.

### 4. Run the Development Servers

This application uses Next.js for the frontend and Genkit for the AI backend. You'll need to run both concurrently in separate terminals.

1.  **Terminal 1: Start the Next.js App**
    ```bash
    npm run dev
    ```
    This will start the main application on `localhost:3000`.

2.  **Terminal 2: Start the Genkit AI Flows**
    ```bash
    npm run genkit:watch
    ```
    This starts the Genkit development server, which allows the AI flows to be executed.

Once both servers are running, your application will be fully functional.
