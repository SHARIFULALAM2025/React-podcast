// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA9sr9CPyCZhvjzOVFxVgqLJvSSs7jqXp4",
    authDomain: "email-password--auth-edb47.firebaseapp.com",
    projectId: "email-password--auth-edb47",
    storageBucket: "email-password--auth-edb47.firebasestorage.app",
    messagingSenderId: "180147843379",
    appId: "1:180147843379:web:de2b547b83dd6718500e46"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
