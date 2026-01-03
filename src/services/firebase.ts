// Import the functions you need from the SDKs you need
//import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCagzTRTpbngbV28uUUSRoWw5aoLYsijec",
  authDomain: "alertcard.firebaseapp.com",
  projectId: "alertcard",
  storageBucket: "alertcard.firebasestorage.app",
  messagingSenderId: "1024587580284",
  appId: "1:1024587580284:web:13926df8014881f08cdaf9",
  measurementId: "G-5JCEXNDKZ9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
export const auth = getAuth(app);