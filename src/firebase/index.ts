'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAnalytics, isSupported as isAnalyticsSupported, Analytics } from 'firebase/analytics';
import { getRemoteConfig, isSupported as isRemoteConfigSupported, RemoteConfig } from 'firebase/remote-config';

export interface FirebaseSdks {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
  analytics: Analytics | null;
  remoteConfig: RemoteConfig | null;
}

// Global variable to store singleton instances
let sdkCache: FirebaseSdks | null = null;

export function initializeFirebase(): FirebaseSdks {
  if (sdkCache) return sdkCache;

  const isClient = typeof window !== 'undefined';
  
  let app: FirebaseApp;
  
  if (!getApps().length) {
    // In App Hosting, environment variables are injected at runtime.
    // We prefer the hardcoded config for build-time safety.
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }

  const auth = getAuth(app);
  const firestore = getFirestore(app);
  
  let analytics: Analytics | null = null;
  let remoteConfig: RemoteConfig | null = null;

  // Analytics and Remote Config are only supported in the browser
  if (isClient && app.options.apiKey) {
    // We check support. Note: these are async in the SDK but we want a sync return for our hooks.
    // The hooks themselves handle the case where these might be null initially.
    isAnalyticsSupported().then(supported => {
      if (supported) {
        try {
          getAnalytics(app);
        } catch (e) {
          console.warn('Analytics init failed', e);
        }
      }
    });

    isRemoteConfigSupported().then(supported => {
      if (supported) {
        try {
          const rc = getRemoteConfig(app);
          rc.defaultConfig = { 'header_cta_text': 'Get a Quote' };
          rc.settings.minimumFetchIntervalMillis = 3600000;
        } catch (e) {
          console.warn('Remote Config init failed', e);
        }
      }
    });
  }

  sdkCache = {
    firebaseApp: app,
    auth,
    firestore,
    analytics,
    remoteConfig,
  };

  return sdkCache;
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './errors';
export * from './error-emitter';
