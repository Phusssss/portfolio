"use client";

import { useEffect, useState } from "react";
import { getPortfolios } from "@/core/firestore/portfolio";
import { useAppStore } from "@/store";

export function usePortfolios() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user, portfolios, setPortfolios } = useAppStore();

  useEffect(() => {
    if (!user) {
      setPortfolios([]);
      setLoading(false);
      return;
    }

    async function fetchPortfolios() {
      try {
        const data = await getPortfolios(user!.uid);
        setPortfolios(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch portfolios");
      } finally {
        setLoading(false);
      }
    }

    fetchPortfolios();
  }, [user, setPortfolios]);

  return { portfolios, loading, error };
}
