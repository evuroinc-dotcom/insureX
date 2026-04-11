'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';
import { getRemoteConfig, isSupported as isRemoteConfigSupported } from 'firebase/remote-config';

// Robust initialization that handles Next.js build-time vs runtime differences
export function initializeFirebase() {
  const isClient = typeof window !== 'undefined';
  
  let app: FirebaseApp;
  
  if (!getApps().length) {
    try {
      // During build-time (server), always prefer the explicit config object
      // App Hosting environment variables are typically injected at runtime, not build-time
      if (!isClient) {
        app = initializeApp(firebaseConfig);
      } else {
        // On client, attempt zero-arg init which integrates with App Hosting runtime
        try {
          app = initializeApp();
        } catch (e) {
          app = initializeApp(firebaseConfig);
        }
      }
    } catch (e) {
      app = initializeApp(firebaseConfig);
    }
  } else {
    app = getApp();
  }

  const auth = getAuth(app);
  const firestore = getFirestore(app);
  
  return getSdks(app, auth, firestore);
}

export function getSdks(firebaseApp: FirebaseApp, auth: any, firestore: any) {
  const isClient = typeof window !== 'undefined';
  
  // Remote Config and Analytics MUST be initialized on the client only
  // and ONLY if the App was initialized with a valid API key
  let remoteConfig = null;
  let analytics = null;

  if (isClient && firebaseApp.options.apiKey) {
    // We check for support and initialize asynchronously to prevent build-time dependencies
    isRemoteConfigSupported().then((supported) => {
      if (supported) {
        try {
          const rc = getRemoteConfig(firebaseApp);
          rc.defaultConfig = { 'header_cta_text': 'Get a Quote' };
          rc.settings.minimumFetchIntervalMillis = 3600000;
        } catch (e) {
          console.warn('Remote Config init failed:', e);
        }
      }
    });

    isAnalyticsSupported().then((supported) => {
      if (supported) {
        try {
          getAnalytics(firebaseApp);
        } catch (e) {
          console.warn('Analytics init failed:', e);
        }
      }
    });
  }

  return {
    firebaseApp,
    auth,
    firestore,
    analytics: null, // Initialized via global instance, handled by hooks
    remoteConfig: null, // Initialized via global instance, handled by hooks
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './errors';
export * from './error-emitter';
