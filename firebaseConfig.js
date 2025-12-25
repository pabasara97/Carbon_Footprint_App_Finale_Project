// firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC4epv5aCdjKYdFG8k-Rziw9PNDlIJlbYU",
  authDomain: "carbon-footprint-app-85132.firebaseapp.com",
  projectId: "carbon-footprint-app-85132",
  storageBucket: "carbon-footprint-app-85132.firebasestorage.app",
  messagingSenderId: "1030618916411",
  appId: "1:1030618916411:web:a09de8a051ae0f2bfd5e1e",
  measurementId: "G-TB2V0DGTGB"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
