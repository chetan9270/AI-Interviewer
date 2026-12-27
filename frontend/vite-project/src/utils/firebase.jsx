
import { initializeApp } from "firebase/app";
import{getAuth , GoogleAuthProvider} from "firebase/auth"


const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API ,
  authDomain: "ai-interviewer-50b2a.firebaseapp.com",
  projectId: "ai-interviewer-50b2a",
  storageBucket: "ai-interviewer-50b2a.firebasestorage.app",
  messagingSenderId: "480804705725",
  appId: "1:480804705725:web:93041aa1b2d6722a786ed4",
  measurementId: "G-BJLW7BWJHQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt: "select_account"
});

export { auth, provider };