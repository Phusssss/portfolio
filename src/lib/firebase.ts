import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAnalytics, type Analytics } from "firebase/analytics";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";

let app: FirebaseApp | null = null;
let analyticsInstance: Analytics | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;
let storageInstance: FirebaseStorage | null = null;

function getApp(): FirebaseApp {
  if (!app) {
    const firebaseConfig = {
      apiKey: "AIzaSyCkNsFzyVbGKtE3w2eqEQqGioWop2F-Et4",
      authDomain: "portfolioforyou.firebaseapp.com",
      projectId: "portfolioforyou",
      storageBucket: "portfolioforyou.firebasestorage.app",
      messagingSenderId: "418536959895",
      appId: "1:418536959895:web:629858b6b68697a79cded2",
      measurementId: "G-BSBRPLH1TW",
    };
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  }
  return app;
}

export function getFirebaseAnalytics(): Analytics {
  if (!analyticsInstance && typeof window !== "undefined") {
    analyticsInstance = getAnalytics(getApp());
  }
  return analyticsInstance!;
}

export function getFirebaseAuth(): Auth {
  if (!authInstance) {
    authInstance = getAuth(getApp());
  }
  return authInstance;
}

export function getFirebaseDb(): Firestore {
  if (!dbInstance) {
    dbInstance = getFirestore(getApp());
  }
  return dbInstance;
}

export function getFirebaseStorage(): FirebaseStorage {
  if (!storageInstance) {
    storageInstance = getStorage(getApp());
  }
  return storageInstance;
}
