/**
 * Standardized Firebase redirection to the centralized client SDKs.
 * This ensures only one initialization point exists for the application.
 */
import { initializeFirebase } from '@/firebase';

const services = initializeFirebase();

export const auth = services.auth;
export const db = services.firestore;
export const storage = null; // Storage is handled via specialized cloud providers in this app
