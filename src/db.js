import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { EMPTY } from './constants';

// Firebase config - replace with your own values from https://console.firebase.google.com
const firebaseConfig = {
  apiKey: 'AIzaSyCTMvuFLLta92vLDF5MVFA-qzM2aWAaVJ8',
  authDomain: 'jyosh-todo-list.firebaseapp.com',
  projectId: 'jyosh-todo-list',
  storageBucket: 'jyosh-todo-list.firebasestorage.app',
  messagingSenderId: '254462722251',
  appId: '1:254462722251:web:fc326b3893d7d26a6edb4e',
};

let app, db, REF;
let firebaseReady = false;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  REF = doc(db, 'tracker', 'shared');
  firebaseReady = true;
} catch (e) {
  console.warn('Firebase initialization failed:', e);
}

function isConfigured() {
  return firebaseReady;
}

export async function dbLoad() {
  if (isConfigured()) {
    try {
      const snap = await getDoc(REF);
      return snap.exists() ? snap.data().payload : null;
    } catch (e) {
      console.error('load', e);
      return null;
    }
  }
  try {
    const r = localStorage.getItem('gt_data');
    return r ? JSON.parse(r) : EMPTY;
  } catch {
    return EMPTY;
  }
}

export async function dbSave(data) {
  if (isConfigured()) {
    try {
      await setDoc(REF, { payload: data });
      return;
    } catch (e) {
      console.error('save', e);
    }
  }
  try {
    localStorage.setItem('gt_data', JSON.stringify(data));
  } catch {}
}

export function dbSubscribe(cb) {
  if (isConfigured()) {
    return onSnapshot(REF, (snap) => {
      if (snap.exists()) cb(snap.data().payload);
    });
  }
  return () => {};
}
