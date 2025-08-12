// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// IMPORTANT: This is a public configuration and is safe to expose.
// Security is handled by Firebase Security Rules.
const firebaseConfig = {
  projectId: "campusconnect-6txnx",
  appId: "1:760875065041:web:a4e29ea3d0474c39eceff0",
  storageBucket: "campusconnect-6txnx.firebasestorage.app",
  apiKey: "AIzaSyDrkWvaYzSZO2XVDPsXc1F3PcRRV6gzYgQ",
  authDomain: "campusconnect-6txnx.firebaseapp.com",
  messagingSenderId: "760875065041"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
