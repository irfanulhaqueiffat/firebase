// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";

import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration

// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {

  apiKey: "AIzaSyCXT9EYeEvsCy6Ao8EHb-2IrgQTg8Pv7zY",

  authDomain: "note-project-ec60b.firebaseapp.com",

  projectId: "note-project-ec60b",

  storageBucket: "note-project-ec60b.firebasestorage.app",

  messagingSenderId: "910693357826",

  appId: "1:910693357826:web:150a7ccc618f3f55618a1b",

  measurementId: "G-WP57D849M0"

};


// Initialize Firebase

const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);
export default app