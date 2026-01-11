import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, FacebookAuthProvider, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'demo-api-key',
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'demo.firebaseapp.com',
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'demo-project',
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'demo.appspot.com',
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '000000000000',
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:000000000000:web:0000000000000000000000',
};

// Check if Firebase credentials are configured
export const isFirebaseConfigured = !!(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
);

// Create placeholder objects for SSR
const createPlaceholders = () => ({
    app: {} as FirebaseApp,
    auth: {} as Auth,
    db: {} as Firestore,
    storage: {} as FirebaseStorage,
    googleProvider: {} as GoogleAuthProvider,
    facebookProvider: {} as FacebookAuthProvider,
});

// Initialize Firebase lazily
const getFirebaseServices = () => {
    if (typeof window === 'undefined') {
        return createPlaceholders();
    }

    try {
        const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
        return {
            app,
            auth: getAuth(app),
            db: getFirestore(app),
            storage: getStorage(app),
            googleProvider: new GoogleAuthProvider(),
            facebookProvider: new FacebookAuthProvider(),
        };
    } catch (error) {
        console.warn('Firebase initialization error:', error);
        return createPlaceholders();
    }
};

const services = getFirebaseServices();

export const app = services.app;
export const auth = services.auth;
export const db = services.db;
export const storage = services.storage;
export const googleProvider = services.googleProvider;
export const facebookProvider = services.facebookProvider;

export default app;
