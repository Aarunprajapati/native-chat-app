// Import the functions you need from the SDKs you need
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { collection, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCRQ0QT75FrcR1mMicl04740jnlPpy0BCo",
  authDomain: "native-chat-app-32150.firebaseapp.com",
  projectId: "native-chat-app-32150",
  storageBucket: "native-chat-app-32150.firebasestorage.app",
  messagingSenderId: "452687939985",
  appId: "1:452687939985:web:b73edde486ef2e84713230",
  measurementId: "G-RC6G76Q08Y",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);

export const usersRef = collection(db, "users");
export const roomsRef = collection(db, "rooms");
