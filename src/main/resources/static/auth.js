import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-analytics.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  setPersistence,
  sendPasswordResetEmail,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

// --- Firebase Config ---
const firebaseConfig = {
  apiKey: "AIzaSyAiRAD4bUAZDVtZtGhwPYIIWA_7NvzYOJE",
  authDomain: "hoopeebike.firebaseapp.com",
  projectId: "hoopeebike",
  storageBucket: "hoopeebike.firebasestorage.app",
  messagingSenderId: "643324521000",
  appId: "1:643324521000:web:6bf0d9fcceb71c9e02e31d",
  measurementId: "G-Y3J5E564NX"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
getAnalytics(app);

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Keep user signed in
setPersistence(auth, browserLocalPersistence).catch(console.warn);

// --- Prevent multiple sign-in clicks ---
let isAuthInProgress = false;
function lockAuth() {
  if (isAuthInProgress) return true;
  isAuthInProgress = true;
  return false;
}
function unlockAuth() {
  isAuthInProgress = false;
}

// --- Core API ---
const firebaseAuth = {
  async signIn(email, password) {
    if (lockAuth()) return;
    try {
      return await signInWithEmailAndPassword(auth, email, password);
    } finally {
      unlockAuth();
    }
  },
  async signUp(email, password, displayName) {
    if (lockAuth()) return;
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName) {
        await updateProfile(cred.user, { displayName });
      }
      return cred;
    } finally {
      unlockAuth();
    }
  },
  async googleSignIn() {
    if (lockAuth()) return;
    try {
      return await signInWithPopup(auth, googleProvider);
    } finally {
      unlockAuth();
    }
  },
  async forgotPassword(email) {
    if (!email) throw new Error("Please enter your email first.");
    await sendPasswordResetEmail(auth, email);
    return "Password reset email sent. Please check your inbox.";
  },
  async signOut() {
    return signOut(auth);
  },
  getCurrentUser() {
    return auth.currentUser;
  },
  onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, callback);
  },
  async getIdToken(forceRefresh = false) {
    const user = auth.currentUser;
    if (!user) return null;
    return user.getIdToken(forceRefresh);
  }
};

// --- Navbar auth UI ---
function setupNavbarAuthUI(user) {
  const loginLink = document.getElementById('nav-login');
  const profileWrap = document.getElementById('nav-profile-wrap');
  const profileName = document.getElementById('nav-profile-name');

  if (user) {
    if (loginLink) loginLink.style.display = 'none';
    if (profileWrap) profileWrap.style.display = 'flex';
    if (profileName) profileName.textContent = user.displayName || user.email;
  } else {
    if (loginLink) loginLink.style.display = 'inline-flex';
    if (profileWrap) profileWrap.style.display = 'none';
  }
}

onAuthStateChanged(auth, (user) => {
  setupNavbarAuthUI(user);
});

// --- Require Auth ---
function requireAuth(redirectTo = '/auth.html') {
  return new Promise(resolve => {
    const unsub = onAuthStateChanged(auth, user => {
      unsub();
      if (!user) {
        const current = window.location.pathname + window.location.search;
        window.location.href = `${redirectTo}?redirect=${encodeURIComponent(current)}`;
      } else {
        resolve(user);
      }
    });
  });
}

// Attach globally
window.firebaseAuth = firebaseAuth;
window.requireAuth = requireAuth;

export { auth, firebaseAuth, requireAuth };
