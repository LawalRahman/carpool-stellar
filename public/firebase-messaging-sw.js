// Firebase Messaging Service Worker
// This file is required for Firebase Cloud Messaging to work in the browser.
// If you are not using Firebase, you can leave this file empty to avoid 404 errors.

import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging/sw";

// Initialize the Firebase app in the service worker
// Note: This requires a valid firebaseConfig. 
// If you haven't set up Firebase yet, this will just prevent the 404.
/*
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);
*/
