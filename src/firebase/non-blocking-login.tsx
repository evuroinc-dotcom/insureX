
'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  // Assume getAuth and app are initialized elsewhere
} from 'firebase/auth';

// This file is now deprecated in favor of direct async/await calls in the UI components.
// The functions are kept for reference but are no longer used in the primary auth flow.

/** 
 * @deprecated Use `signInAnonymously` directly with async/await in your component.
 * Initiate anonymous sign-in (non-blocking). 
 */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance);
}

/** 
 * @deprecated Use `createUserWithEmailAndPassword` directly with async/await in your component.
 * Initiate email/password sign-up (non-blocking). 
 */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string): void {
  createUserWithEmailAndPassword(authInstance, email, password);
}

/** 
 * @deprecated Use `signInWithEmailAndPassword` directly with async/await in your component.
 * Initiate email/password sign-in (non-blocking). 
 */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  signInWithEmailAndPassword(authInstance, email, password);
}
