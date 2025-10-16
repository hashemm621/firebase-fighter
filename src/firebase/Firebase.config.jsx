// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDCjWBnUdYF-uWmiqmVZLZ4lKotZI11C_o",
  authDomain: "fir-fighter-fbaec.firebaseapp.com",
  projectId: "fir-fighter-fbaec",
  storageBucket: "fir-fighter-fbaec.firebasestorage.app",
  messagingSenderId: "1052055774377",
  appId: "1:1052055774377:web:da4a65b6e8be07e36075b8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);