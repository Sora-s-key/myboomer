// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA-FVOXF2ifv1XsHWP-t3f43drZ3dvwiJ8",
  authDomain: "studio-2175836479-3715c.firebaseapp.com",
  projectId: "studio-2175836479-3715c",
  storageBucket: "studio-2175836479-3715c.appspot.com",
  messagingSenderId: "637007089505",
  appId: "1:637007089505:web:88d1884db9af27c1f97f20"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
