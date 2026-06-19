import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp,
} from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";
import type { Portfolio } from "@/types";

const PORTFOLIOS_COLLECTION = "portfolios";

export async function getPortfolios(uid: string): Promise<Portfolio[]> {
  const q = query(
    collection(getFirebaseDb(), PORTFOLIOS_COLLECTION),
    where("uid", "==", uid)
  );
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate() || new Date(),
    updatedAt: doc.data().updatedAt?.toDate() || new Date(),
  })) as Portfolio[];
}

export async function getPortfolio(id: string): Promise<Portfolio | null> {
  const docRef = doc(getFirebaseDb(), PORTFOLIOS_COLLECTION, id);
  const docSnap = await getDoc(docRef);
  
  if (!docSnap.exists()) {
    return null;
  }
  
  const data = docSnap.data();
  return {
    id: docSnap.id,
    ...data,
    createdAt: data.createdAt?.toDate() || new Date(),
    updatedAt: data.updatedAt?.toDate() || new Date(),
  } as Portfolio;
}

export async function getPortfolioBySlug(slug: string): Promise<Portfolio | null> {
  const q = query(
    collection(getFirebaseDb(), PORTFOLIOS_COLLECTION),
    where("slug", "==", slug)
  );
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) {
    return null;
  }
  
  const doc = snapshot.docs[0];
  const data = doc.data();
  return {
    id: doc.id,
    ...data,
    createdAt: data.createdAt?.toDate() || new Date(),
    updatedAt: data.updatedAt?.toDate() || new Date(),
  } as Portfolio;
}

export async function createPortfolio(
  portfolio: Omit<Portfolio, "id" | "createdAt" | "updatedAt">
): Promise<Portfolio> {
  const now = Timestamp.now();
  const docRef = await addDoc(collection(getFirebaseDb(), PORTFOLIOS_COLLECTION), {
    ...portfolio,
    createdAt: now,
    updatedAt: now,
  });
  
  return {
    id: docRef.id,
    ...portfolio,
    createdAt: now.toDate(),
    updatedAt: now.toDate(),
  };
}

export async function updatePortfolio(
  id: string,
  data: Partial<Portfolio>
): Promise<void> {
  const docRef = doc(getFirebaseDb(), PORTFOLIOS_COLLECTION, id);
  const { id: _, ...updateData } = data;
  
  await updateDoc(docRef, {
    ...updateData,
    updatedAt: Timestamp.now(),
  });
}

export async function deletePortfolio(id: string): Promise<void> {
  const docRef = doc(getFirebaseDb(), PORTFOLIOS_COLLECTION, id);
  await deleteDoc(docRef);
}

export async function duplicatePortfolio(
  id: string,
  newTitle: string,
  newSlug: string
): Promise<Portfolio> {
  const original = await getPortfolio(id);
  if (!original) {
    throw new Error("Portfolio not found");
  }
  
  return createPortfolio({
    uid: original.uid,
    themeId: original.themeId,
    themeVersion: original.themeVersion,
    title: newTitle,
    slug: newSlug,
    data: original.data,
  });
}
