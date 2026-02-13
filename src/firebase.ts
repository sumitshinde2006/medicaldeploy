import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  User,
  UserCredential,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBA4NmUs5vvzRhCTpTedGalJSrUb3el-Do',
  authDomain: 'medical-deploy-71c0b.firebaseapp.com',
  projectId: 'medical-deploy-71c0b',
  storageBucket: 'medical-deploy-71c0b.firebasestorage.app',
  messagingSenderId: '119810793340',
  appId: '1:119810793340:web:7fbc6e8ffb4b6db4cb0ef9',
  measurementId: 'G-VKX3MD1HK7',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export async function signIn(email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signUp(email: string, password: string): Promise<UserCredential> {
  return createUserWithEmailAndPassword(auth, email, password);
}

export async function signOutUser(): Promise<void> {
  return firebaseSignOut(auth);
}

export function onAuthStateChanged(callback: (user: User | null) => void) {
  return firebaseOnAuthStateChanged(auth, callback);
}

export { auth };
