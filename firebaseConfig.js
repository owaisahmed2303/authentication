// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-analytics.js";
import { GoogleAuthProvider,signInWithPopup ,onAuthStateChanged,signOut,sendPasswordResetEmail, deleteUser, getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc, updateDoc, onSnapshot, query, where } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries from ""
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCPf-s9M0dvGhxME_fI0gxOCNxYgzPct7M",
  authDomain: "authpractice-e1e2e.firebaseapp.com",
  projectId: "authpractice-e1e2e",
  storageBucket: "authpractice-e1e2e.firebasestorage.app",
  messagingSenderId: "669393772515",
  appId: "1:669393772515:web:00442986fab9e875ac8ad6",
  measurementId: "G-BDGS601Q6Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export { getAuth,signOut, createUserWithEmailAndPassword,signInWithEmailAndPassword, GoogleAuthProvider,signInWithPopup ,onAuthStateChanged }
export { getFirestore, collection,getDocs, addDoc, deleteDoc, doc, updateDoc }

