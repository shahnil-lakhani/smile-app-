import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Replace these values with your own from the Firebase Console
// or use .env files (VITE_FIREBASE_API_KEY, etc.)
const firebaseConfig = {
    apiKey: "AIzaSyApDVgIcTWmSPGlq95H2E-DOQN6Agq-8xw",
    authDomain: "cameraapp-e473e.firebaseapp.com",
    projectId: "cameraapp-e473e",
    storageBucket: "cameraapp-e473e.firebasestorage.app",
    messagingSenderId: "872235036606",
    appId: "1:872235036606:web:ff86fdfcca0a1856d213ef",
    measurementId: "G-XCF88RWHB6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
