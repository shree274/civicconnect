// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyBcKYFjhmpiD49PJPSGXWOBatvBJVqlhUQ",
    authDomain: "civicconnect-4d54c.firebaseapp.com",
    projectId: "civicconnect-4d54c",
    storageBucket: "civicconnect-4d54c.firebasestorage.app",
    messagingSenderId: "756945294606",
    appId: "1:756945294606:web:91b00f06963e906233335f"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Authentication
const auth = firebase.auth();

// Firestore
const db = firebase.firestore();