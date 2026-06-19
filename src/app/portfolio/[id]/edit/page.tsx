"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { getPortfolio, updatePortfolio } from "@/core/firestore/portfolio";
import { loadTheme } from "@/core/theme-loader";
import { ensureThemesRegistered } from "@/core/theme-loader/client";
import { Button } from "@/components/ui/button";
import type { Portfolio, ThemePlugin } from "@/types";

export default function PortfolioEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [theme, setTheme] = useState<ThemePlugin | null>(null);
  const [data, setData] = useState<Record<string, any>>({});
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    async function loadPortfolioAndTheme() {
      try {
        ensureThemesRegistered();
        const portfolioData = await getPortfolio(id);
        if (!portfolioData) {
          router.push("/dashboard");
          return;
        }
        
        setPortfolio(portfolioData);
        setData(portfolioData.data);
        
        const themePlugin = await loadTheme(portfolioData.themeId);
        if (themePlugin) {
          setTheme(themePlugin);
        }
      } catch (error) {
        console.error("Failed to load portfolio:", error);
        router.push("/dashboard");
      } finally {
        setLoading(false);
      }
    }
    
    loadPortfolioAndTheme();
  }, [id, router]);

  async function handleSave() {
    if (!portfolio) return;
    
    setSaving(true);
    try {
      await updatePortfolio(portfolio.id, { data });
    } catch (error) {
      console.error("Failed to save portfolio:", error);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading editor...</p>
      </div>
    );
  }

  if (!portfolio || !theme) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Portfolio or theme not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-card">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => router.push("/dashboard")}>
              ← Back
            </Button>
            <h1 className="text-lg font-semibold">{portfolio.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => window.open(`/${portfolio.slug}`, "_blank")}>
              Preview
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </header>
      
      <div className="flex-1 flex">
        <div className="w-1/2 border-r overflow-auto p-4">
          <h2 className="text-lg font-semibold mb-4">Editor</h2>
          <theme.Editor data={data} onChange={setData} />
        </div>
        
        <div className="w-1/2 overflow-auto p-4 bg-muted/30">
          <h2 className="text-lg font-semibold mb-4">Preview</h2>
          <theme.Preview data={data} />
        </div>
      </div>
    </div>
  );
}
