// Firebase web SDK — loaded from the CDN to keep the site build-free.
// Keep the version in sync with the `firebase` dependency in package.json.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

// Firebase web config values are public identifiers, not secrets.
// Data access is controlled by Security Rules and authorized domains.
const firebaseConfig = {
  apiKey: "AIzaSyDRN_jIblloNRnsXvysW9xnET6tmBup-_U",
  authDomain: "kupapay-2026.firebaseapp.com",
  projectId: "kupapay-2026",
  storageBucket: "kupapay-2026.firebasestorage.app",
  messagingSenderId: "624315816536",
  appId: "1:624315816536:web:8f9cba39261d169b81482d"
};

export const app = initializeApp(firebaseConfig);
