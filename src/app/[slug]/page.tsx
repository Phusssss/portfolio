"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { getPortfolioBySlug } from "@/core/firestore/portfolio";
import { loadTheme } from "@/core/theme-loader";
import { ensureThemesRegistered } from "@/core/theme-loader/client";
import type { Portfolio, ThemePlugin } from "@/types";

export default function PublicPortfolioPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [theme, setTheme] = useState<ThemePlugin | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        ensureThemesRegistered();
        const portfolioData = await getPortfolioBySlug(slug);
        if (!portfolioData) {
          setError("Portfolio not found");
          return;
        }
        setPortfolio(portfolioData);

        const themePlugin = await loadTheme(portfolioData.themeId);
        if (!themePlugin) {
          setError("Theme not found");
          return;
        }
        setTheme(themePlugin);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load portfolio");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (error || !portfolio || !theme) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>{error || "Portfolio not found"}</p>
      </div>
    );
  }

  return <theme.Portfolio data={portfolio.data} />;
}
