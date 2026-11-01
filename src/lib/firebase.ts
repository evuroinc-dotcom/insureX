'use client';
import { initializeFirebase } from '@/firebase';

/**
 * Unified Firebase instance access for the application.
 * Centralizing initialization prevents "Service not available" errors.
 */

const services = initializeFirebase();

export const app = services.firebaseApp;
export const auth = services.auth;
export const db = services.firestore;
export const storage = null; // Storage not explicitly initialized in standard config yet
