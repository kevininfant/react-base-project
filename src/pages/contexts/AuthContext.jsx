// src/contexts/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  signInWithCustomToken,
  signInAnonymously
} from 'firebase/auth';

// --- Firebase Configuration and Initialization ---
// Global variables provided by the Canvas environment
const firebaseConfig =  {
  apiKey: "AIzaSyByiAIHNil4NnxZQ_K-EUSbyp7NnlSjZB8",
  authDomain: "usermanagement-a8c33.firebaseapp.com",
  projectId: "usermanagement-a8c33",
  storageBucket: "usermanagement-a8c33.firebasestorage.app",
  messagingSenderId: "256888424247",
  appId: "1:256888424247:web:0818eb2a12ef5cbc6dbcb2",
  measurementId: "G-XPV2HY0ZQE"
};
const initialAuthToken =  null;

// Initialize Firebase App
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// --- Auth Context Setup ---
const AuthContext = createContext(null);

// Custom hook to use the Auth Context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('info'); // 'success', 'error', 'info'

  // Helper to display messages
  const displayMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage(null);
    }, 5000); // Hide message after 5 seconds
  };

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (initialAuthToken) {
          await signInWithCustomToken(auth, initialAuthToken);
          displayMessage('Signed in with custom token.', 'success');
        } else {
          await signInAnonymously(auth);
          displayMessage('Signed in anonymously.', 'info');
        }
      } catch (error) {
        console.warn("Initial authentication failed, proceeding without token/anonymous:", error);
        displayMessage(`Initial auth failed: ${error.message}`, 'error');
      } finally {
        // Listen for authentication state changes after initial sign-in attempt
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser);
          setIsAuthenticated(!!currentUser);
          setLoading(false);
        });
        return () => unsubscribe(); // Cleanup the listener on component unmount
      }
    };

    initAuth();
  }, []); // Run only once on component mount

  const login = async (email, password) => {
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      displayMessage('Login successful!', 'success');
      return userCredential.user;
    } catch (error) {
      displayMessage(`Login failed: ${error.message}`, 'error');
      console.error("Login error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email, password) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      displayMessage('Sign up successful! You are now logged in.', 'success');
      return userCredential.user;
    } catch (error) {
      displayMessage(`Sign up failed: ${error.message}`, 'error');
      console.error("Sign up error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      displayMessage('Logged out successfully.', 'success');
    } catch (error) {
      displayMessage(`Logout failed: ${error.message}`, 'error');
      console.error("Logout error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const authContextValue = {
    user,
    isAuthenticated,
    loading,
    message,
    messageType,
    login,
    signup,
    logout,
    displayMessage
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};
