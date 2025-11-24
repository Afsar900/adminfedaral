import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyA…", 
    authDomain: "federal-admin.firebaseapp.com",
    projectId: "federal-admin",
    storageBucket: "federal-admin.appspot.com",
    messagingSenderId: "428335190766",
    appId: "1:428335190766:web:3906724059660130d7959f"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);