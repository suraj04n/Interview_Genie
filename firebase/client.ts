// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBB5k_NljoI6kK9zFt6vgaCL17x_iYLPxc",
  authDomain: "ai-interview-c505f.firebaseapp.com",
  projectId: "ai-interview-c505f",
  storageBucket: "ai-interview-c505f.firebasestorage.app",
  messagingSenderId: "841510775856",
  appId: "1:841510775856:web:b65488a1160b0b55a311f5",
  measurementId: "G-9E4DX67XNS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);