import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCLStq5B_uLPB2gLh-04pe4lY-SNv3VteM",
  authDomain: "promptwise-61bf1.firebaseapp.com",
  projectId: "promptwise-61bf1",
  storageBucket: "promptwise-61bf1.firebasestorage.app",
  messagingSenderId: "821364626594",
  appId: "1:821364626594:web:c632cb92771a7f9bc7b3fb",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

export const db = getFirestore(app);