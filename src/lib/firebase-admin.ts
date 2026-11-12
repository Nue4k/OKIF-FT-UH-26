import { getApps, initializeApp, cert, getApp } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import { getAuth, Auth } from 'firebase-admin/auth';
import { getStorage, Storage } from 'firebase-admin/storage';

function initFirebaseAdmin() {
  if (getApps().length > 0) {
    return getApp();
  }

  let privateKey = process.env.FIREBASE_PRIVATE_KEY;
  if (privateKey) {
    // Handle literal "\n" strings from Vercel env, and strip accidental quotes
    privateKey = privateKey.replace(/\\n/g, '\n').replace(/^"|"$/g, '');
  }

  const projectId = process.env.FIREBASE_PROJECT_ID?.replace(/^"|'|"|'$/g, '')?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.replace(/^"|'|"|'$/g, '')?.trim();

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  try {
    const app = initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey: privateKey.trim(),
      }),
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    });
    console.log('Firebase Admin initialized successfully.');
    return app;
  } catch (error) {
    console.error('Firebase Admin initialization error:', error);
    return null;
  }
}

initFirebaseAdmin();

// Lazy proxies to maintain 100% backward compatibility with `adminDb.collection(...)`,
// but defer calling getFirestore() until the first actual access.
const adminDb = new Proxy({} as Firestore, {
  get(_target, prop) {
    initFirebaseAdmin();
    const db = getFirestore();
    const val = (db as any)[prop];
    return typeof val === 'function' ? val.bind(db) : val;
  },
});

const adminAuth = new Proxy({} as Auth, {
  get(_target, prop) {
    initFirebaseAdmin();
    const auth = getAuth();
    const val = (auth as any)[prop];
    return typeof val === 'function' ? val.bind(auth) : val;
  },
});

const adminStorage = new Proxy({} as Storage, {
  get(_target, prop) {
    initFirebaseAdmin();
    const storage = getStorage();
    const val = (storage as any)[prop];
    return typeof val === 'function' ? val.bind(storage) : val;
  },
});

export { adminDb, adminAuth, adminStorage };
