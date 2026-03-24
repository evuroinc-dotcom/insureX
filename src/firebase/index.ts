'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';
import { getRemoteConfig } from 'firebase/remote-config';

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (!getApps().length) {
    // Important! initializeApp() is called without any arguments because Firebase App Hosting
    // integrates with the initializeApp() function to provide the environment variables needed to
    // populate the FirebaseOptions in production. It is critical that we attempt to call initializeApp()
    // without arguments.
    let firebaseApp;
    try {
      // Attempt to initialize via Firebase App Hosting environment variables
      firebaseApp = initializeApp();
    } catch (e) {
      // Only warn in production because it's normal to use the firebaseConfig to initialize
      // during development
      if (process.env.NODE_ENV === "production") {
        console.warn('Automatic initialization failed. Falling back to firebase config object.', e);
      }
      firebaseApp = initializeApp(firebaseConfig);
    }

    return getSdks(firebaseApp);
  }

  // If already initialized, return the SDKs with the already initialized App
  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  const isClient = typeof window !== 'undefined';
  
  // Remote Config and Analytics MUST be initialized on the client only.
  let remoteConfig = null;
  if (isClient) {
    try {
      remoteConfig = getRemoteConfig(firebaseApp);
      // Set default values. These are used if no values are fetched from the server.
      remoteConfig.defaultConfig = {
          'header_cta_text': 'Get a Quote',
      };
      // Set a minimum fetch interval to avoid fetching too frequently.
      remoteConfig.settings.minimumFetchIntervalMillis = 3600000; // 1 hour
    } catch (e) {
      console.warn('Failed to initialize Remote Config:', e);
    }
  }

  const canInitializeAnalytics = isClient && firebaseConfig.measurementId;

  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp),
    analytics: canInitializeAnalytics ? getAnalytics(firebaseApp) : null,
    remoteConfig: remoteConfig,
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './errors';
export * from './error-emitter';
