// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBOooS7CxIccxAp_sdDPFs-jpxEuTy3Wsk",
  authDomain: "streamify-b455e.firebaseapp.com",
  projectId: "streamify-b455e",
  storageBucket: "streamify-b455e.firebasestorage.app",
  messagingSenderId: "78066433524",
  appId: "1:78066433524:web:d92399b1aed3ff52090da1",
  measurementId: "G-FWFZSXMFR2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);