import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAS3HYkPjZBSExbXiFP6xG1Os5721kz-AQ",
  authDomain: "reactjs-a5130.firebaseapp.com",
  projectId: "reactjs-a5130",
  storageBucket: "reactjs-a5130.appspot.com",
  messagingSenderId: "812250205039",
  appId: "1:812250205039:web:59c10e95f7bb0e36e1769a",
  measurementId: "G-M7ZQBV53RR",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
