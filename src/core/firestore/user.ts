import {
  collection,
  doc,
  getDoc,
  setDoc,
  Timestamp,
} from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";
import type { User } from "@/types";

const USERS_COLLECTION = "users";

export async function getUser(uid: string): Promise<User | null> {
  const docRef = doc(getFirebaseDb(), USERS_COLLECTION, uid);
  const docSnap = await getDoc(docRef);
  
  if (!docSnap.exists()) {
    return null;
  }
  
  const data = docSnap.data();
  return {
    uid: docSnap.id,
    ...data,
    createdAt: data.createdAt?.toDate() || new Date(),
  } as User;
}

export async function createUser(user: User): Promise<void> {
  const docRef = doc(getFirebaseDb(), USERS_COLLECTION, user.uid);
  await setDoc(docRef, {
    email: user.email,
    displayName: user.displayName,
    createdAt: Timestamp.now(),
  });
}

export async function updateUser(
  uid: string,
  data: Partial<User>
): Promise<void> {
  const docRef = doc(getFirebaseDb(), USERS_COLLECTION, uid);
  const { uid: _, ...updateData } = data;
  
  await setDoc(docRef, updateData, { merge: true });
}
