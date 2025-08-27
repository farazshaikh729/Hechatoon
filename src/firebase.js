// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDJ3_GOvdOkgpHKoVr1AL50O9cPuS_Oskk",
  authDomain: "practice-authh.firebaseapp.com",
  databaseURL: "https://practice-authh-default-rtdb.firebaseio.com",
  projectId: "practice-authh",
  storageBucket: "practice-authh.appspot.com", // ✅ corrected
  messagingSenderId: "372833307756",
  appId: "1:372833307756:web:b765c9da973594a66b5c49",
  measurementId: "G-JXFX41SCC0"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig); // ✅ now exported

// Analytics (optional — agar use nahi kar rahe toh hata sakte ho)
const ANALYTICS = getAnalytics(app);
