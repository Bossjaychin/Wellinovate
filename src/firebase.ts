import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJWG5X5yzVwMNFrETaRu8cR4wKqARIOjY",
  authDomain: "wellinovate.firebaseapp.com",
  projectId: "wellinovate",
  storageBucket: "wellinovate.firebasestorage.app",
  messagingSenderId: "899242380553",
  appId: "1:899242380553:web:b4f1e6b76243bfe73cd7d8",
  measurementId: "G-16F4PPJQM2"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
export const db = getFirestore(app);
