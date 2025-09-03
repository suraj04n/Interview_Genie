import { initializeApp,getApp,getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDTxG-F8xV0FQqwEB4TYz13-sDdGmKOqd0",
  authDomain: "interviewgenie-53901.firebaseapp.com",
  projectId: "interviewgenie-53901",
  storageBucket: "interviewgenie-53901.firebasestorage.app",
  messagingSenderId: "630262928989",
  appId: "1:630262928989:web:8f1ed028bd844d1e4b5fb4",
  measurementId: "G-4QYFW41Y0C"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);