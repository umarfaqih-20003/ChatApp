// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyChusT1zpxruL_bNxHQoksZZSr0juMsvbo",
  authDomain: "chatapp-f0f9b.firebaseapp.com",
  projectId: "chatapp-f0f9b",
  storageBucket: "chatapp-f0f9b.firebasestorage.app",
  messagingSenderId: "286661659298",
  appId: "1:286661659298:web:f4aea9fa3ea9a33aef65fb"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
