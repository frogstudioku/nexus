import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

export const firebaseConfig = {
  apiKey: "AIzaSyDnZH19igAnPuN5HBy2r0js1Y0jGf0N15k",
  authDomain: "nexus-12dca.firebaseapp.com",
  projectId: "nexus-12dca",
  storageBucket: "nexus-12dca.firebasestorage.app",
  messagingSenderId: "291502761941",
  appId: "1:291502761941:web:2745b05b0e3003a7787f5c",
  measurementId: "G-ZDWYGGE0YE"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
