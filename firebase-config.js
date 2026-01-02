// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDDmZNEC66BOejkx3AYIulCkG_uCh9Ai3k",
  authDomain: "shree-gopal-agency.firebaseapp.com",
  projectId: "shree-gopal-agency",
  storageBucket: "shree-gopal-agency.firebasestorage.app",
  messagingSenderId: "520547615779",
  appId: "1:520547615779:web:1ec95b0857d3399b2b5d96"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = firebase.auth();