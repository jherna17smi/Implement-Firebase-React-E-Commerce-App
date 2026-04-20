import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDe37LnNC3DP7EYZhKL3JQgxY4fGPfUSNI",
  authDomain: "reactecommerce-30b74.firebaseapp.com",
  projectId: "reactecommerce-30b74",
  storageBucket: "reactecommerce-30b74.firebasestorage.app",
  messagingSenderId: "846049409053",
  appId: "1:846049409053:web:a85489094bfd0a1239eef4"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
