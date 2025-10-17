
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBPvxHPRbibHRUxh9aPHNq0U7Wvi66BtSk",
  authDomain: "private-route-firebase-65b87.firebaseapp.com",
  projectId: "private-route-firebase-65b87",
  storageBucket: "private-route-firebase-65b87.firebasestorage.app",
  messagingSenderId: "942994051573",
  appId: "1:942994051573:web:fed1a176a71bb47aefd0bc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);