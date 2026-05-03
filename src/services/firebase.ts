import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

let db: any;
let auth: any;

export async function initFirebase() {
  if (getApps().length > 0) {
    const app = getApps()[0];
    db = getFirestore(app);
    auth = getAuth(app);
    return { db, auth };
  }

  try {
    const configModule = await import('../../firebase-applet-config.json');
    const firebaseConfig = configModule.default;
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    return { db, auth };
  } catch (error) {
    console.error('Firebase config not found or invalid. Please complete the setup in AI Studio.');
    return { db: null, auth: null };
  }
}

export { db, auth };
