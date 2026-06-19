import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  User as FirebaseUser,
} from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase";
import { createUser, getUser } from "@/core/firestore/user";

export async function register(
  email: string,
  password: string,
  displayName: string
): Promise<FirebaseUser> {
  const credential = await createUserWithEmailAndPassword(
    getFirebaseAuth(),
    email,
    password
  );
  
  await updateProfile(credential.user, { displayName });
  
  await createUser({
    uid: credential.user.uid,
    email: credential.user.email || email,
    displayName,
    createdAt: new Date(),
  });
  
  return credential.user;
}

export async function login(
  email: string,
  password: string
): Promise<FirebaseUser> {
  const credential = await signInWithEmailAndPassword(
    getFirebaseAuth(),
    email,
    password
  );
  return credential.user;
}

export async function logout(): Promise<void> {
  await signOut(getFirebaseAuth());
}

export function onAuthChange(callback: (user: FirebaseUser | null) => void) {
  return onAuthStateChanged(getFirebaseAuth(), callback);
}

export async function ensureUserExists(user: FirebaseUser): Promise<void> {
  const existing = await getUser(user.uid);
  if (!existing) {
    await createUser({
      uid: user.uid,
      email: user.email || "",
      displayName: user.displayName || "",
      createdAt: new Date(),
    });
  }
}
