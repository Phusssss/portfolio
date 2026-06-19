"use client";

import { useEffect, useState } from "react";
import { onAuthChange, ensureUserExists } from "@/core/auth";
import { getUser } from "@/core/firestore/user";
import { useAppStore } from "@/store";

export function useAuth() {
  const [loading, setLoading] = useState(true);
  const { user, setUser } = useAppStore();

  useEffect(() => {
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      if (firebaseUser) {
        await ensureUserExists(firebaseUser);
        const userData = await getUser(firebaseUser.uid);
        setUser(userData);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser]);

  return { user, loading };
}
