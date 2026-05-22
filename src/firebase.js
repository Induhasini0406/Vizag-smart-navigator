import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyABkV8Z3uN1pmz4Iim3IaUT2r-3iLAIYds",
  authDomain: "vizag-smart-navigator.firebaseapp.com",
  projectId: "vizag-smart-navigator",
  storageBucket: "vizag-smart-navigator.firebasestorage.app",
  messagingSenderId: "754690909533",
  appId: "1:754690909533:web:cf7e59f59f45ad8670b4b4"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);