import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebaseConfig";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(undefined);

  useEffect(() => {
    // Check if the user is authenticated on app load
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setIsAuthenticated(true);

        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUser({ ...user, ...docSnap.data() });
        } else {
          setUser(user);
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    });
    return unsubscribe;
  }, []);

  const login = async (email, password) => {
    try {
      const response = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: response?.user };
    } catch (e) {
      let msg = e.message;
      if (msg.includes("auth/invalid-credential")) {
        msg = "Invalid email or password.";
      } else if (msg.includes("auth/invalid-email")) {
        msg = "Please enter a valid email address.";
      } else if (msg.includes("auth/user-not-found")) {
        msg = "No account found with this email.";
      } else if (msg.includes("auth/too-many-requests")) {
        msg = "Too many failed attempts. Please try again later.";
      }
      return { success: false, msg: msg };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      return { success: true };
    } catch (e) {
      let msg = e.message;
      if (msg.includes("auth/invalid-credential")) {
        msg = "Invalid credentials. Please try again.";
      }
      return { success: false, msg: msg, error: e };
    }
  };

  const register = async (email, password, username, photoUrl) => {
    try {
      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      await setDoc(doc(db, "users", response?.user?.uid), {
        username,
        photoUrl,
        userId: response?.user?.uid,
      });
      return { success: true, user: response?.user };
    } catch (e) {
      let msg = e.message;
      if (msg.includes("auth/invalid-email")) {
        msg = "Please enter a valid email address.";
      } else if (msg.includes("auth/weak-password")) {
        msg = "Password must be at least 6 characters long.";
      } else if (msg.includes("auth/email-already-in-use")) {
        msg = "An account with that email already exists.";
      }
      return { success: false, msg: msg };
    }
  };

  const props = {
    user,
    isAuthenticated,
    login,
    logout,
    register,
  };

  return <AuthContext.Provider value={props}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
