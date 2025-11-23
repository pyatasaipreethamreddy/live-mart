// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCPmhKPMtRWIBiXhv0h-AA3Sw-kjcDF49k",
  authDomain: "live-mart-e6818.firebaseapp.com",
  projectId: "live-mart-e6818",
  storageBucket: "live-mart-e6818.firebasestorage.app",
  messagingSenderId: "407396650840",
  appId: "1:407396650840:web:726e0f657ac877f80ddf2d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);