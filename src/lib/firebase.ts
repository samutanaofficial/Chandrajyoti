import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCLFIapXXoC0NBBs0EnpSZ5R12RoGvMerw",
  authDomain: "tonal-course-l07pf.firebaseapp.com",
  projectId: "tonal-course-l07pf",
  storageBucket: "tonal-course-l07pf.firebasestorage.app",
  messagingSenderId: "425088967157",
  appId: "1:425088967157:web:38ffc0a2e14f5b2f9000bc"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "ai-studio-chandrajyotigiri-06dc8f4a-fc39-423a-93a1-0dedad89df56");
export const auth = getAuth(app);
export const storage = getStorage(app);
