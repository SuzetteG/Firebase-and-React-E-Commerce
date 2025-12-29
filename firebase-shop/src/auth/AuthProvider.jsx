import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  deleteUser,
} from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc, setDoc, updateDoc, deleteDoc, serverTimestamp } from "firebase/firestore";
import { AuthContext } from "./AuthContext";


export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const snap = await getDoc(doc(db, "users", u.uid));
        setProfile(snap.exists() ? snap.data() : null);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
  }, []);

  const register = async (email, password, extra = {}) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, "users", cred.user.uid), {
      uid: cred.user.uid,
      email: cred.user.email,
      createdAt: serverTimestamp(),
      ...extra,
    });
  };

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const logout = () => signOut(auth);

  const updateProfile = async (updates) => {
    const u = auth.currentUser;
    if (!u) throw new Error("Not signed in");
    await updateDoc(doc(db, "users", u.uid), updates);
    const snap = await getDoc(doc(db, "users", u.uid));
    setProfile(snap.data());
  };

  const deleteAccount = async () => {
    const u = auth.currentUser;
    if (!u) throw new Error("Not signed in");
    await deleteDoc(doc(db, "users", u.uid));
    await deleteUser(u);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, register, login, logout, updateProfile, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
}
