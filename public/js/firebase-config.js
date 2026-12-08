import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDFrKxpJLJWGK0fEtKruFV_bIZQ8eJLo9w",
  authDomain: "proyecto-qr-67ddc.firebaseapp.com",
  projectId: "proyecto-qr-67ddc",
  storageBucket: "proyecto-qr-67ddc.firebasestorage.app",
  messagingSenderId: "632788521509",
  appId: "1:632788521509:web:d4545a284b3e70d0eae5cc",
  measurementId: "G-0ZWED9HYE6"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
