// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD2uq4wxnyP0cKLg6n0HG7wY3xLHqntzA4",
  authDomain: "firbbase-auth.firebaseapp.com",
  projectId: "firbbase-auth",
  storageBucket: "firbbase-auth.firebasestorage.app",
  messagingSenderId: "65660453458",
  appId: "1:65660453458:web:18209eccd01af5e328158b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);