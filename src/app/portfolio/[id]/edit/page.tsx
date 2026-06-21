"use client";

import { useState, useEffect, use, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { getPortfolio, updatePortfolio } from "@/core/firestore/portfolio";
import { loadTheme } from "@/core/theme-loader";
import { ensureThemesRegistered } from "@/core/theme-loader/client";
import { Button } from "@/components/ui/button";
import { Monitor, Tablet, Smartphone } from "lucide-react";
import type { Portfolio, ThemePlugin } from "@/types";

type DeviceView = "desktop" | "tablet" | "mobile";

const DEVICE_OPTIONS: { key: DeviceView; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "desktop", label: "Desktop", Icon: Monitor },
  { key: "tablet", label: "Tablet", Icon: Tablet },
  { key: "mobile", label: "Mobile", Icon: Smartphone },
];

const DEVICE_WIDTHS: Record<DeviceView, number> = {
  desktop: 0,
  tablet: 768,
  mobile: 375,
};

/** The portfolio is designed for desktop; we scale it down to fit the device frame. */
const PORTFOLIO_NATURAL_WIDTH = 1200;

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
  const [deviceView, setDeviceView] = useState<DeviceView>("desktop");
  const [splitPercent, setSplitPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDividerPointerDown = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setIsDragging(true);
  }, []);

  const handleDividerPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = (x / rect.width) * 100;
    setSplitPercent(Math.min(Math.max(pct, 20), 80));
  }, [isDragging]);

  const handleDividerPointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);
  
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
      
      {/* Resizable split pane */}
      <div
        ref={containerRef}
        className="flex-1 flex"
        style={{ userSelect: isDragging ? 'none' : undefined, cursor: isDragging ? 'col-resize' : undefined }}
      >
        {/* Editor pane */}
        <div
          className="overflow-auto p-4"
          style={{ width: `${splitPercent}%`, borderRight: '1px solid hsl(var(--border))' }}
        >
          <h2 className="text-lg font-semibold mb-4">Editor</h2>
          <theme.Editor data={data} onChange={setData} />
        </div>

        {/* Draggable divider */}
        <div
          className="relative flex-shrink-0 cursor-col-resize group"
          style={{ width: 8 }}
          onPointerDown={handleDividerPointerDown}
          onPointerMove={handleDividerPointerMove}
          onPointerUp={handleDividerPointerUp}
        >
          {/* Hover/active strip */}
          <div
            className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] rounded-full transition-colors ${
              isDragging ? 'bg-primary' : 'bg-border group-hover:bg-primary/60'
            }`}
          />
          {/* Drag handle dots */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-[3px] opacity-0 group-hover:opacity-100 transition-opacity">
            <div className={`w-[3px] h-[3px] rounded-full ${isDragging ? 'bg-primary-foreground' : 'bg-muted-foreground'}`} />
            <div className={`w-[3px] h-[3px] rounded-full ${isDragging ? 'bg-primary-foreground' : 'bg-muted-foreground'}`} />
            <div className={`w-[3px] h-[3px] rounded-full ${isDragging ? 'bg-primary-foreground' : 'bg-muted-foreground'}`} />
          </div>
        </div>
        
        {/* Preview pane */}
        <div
          className="overflow-hidden relative flex flex-col"
          style={{ width: `${100 - splitPercent}%` }}
        >
          {/* Device toggle bar */}
          <div className="flex items-center justify-center gap-1 px-3 py-2 border-b bg-background/80 backdrop-blur-sm flex-shrink-0">
            {DEVICE_OPTIONS.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setDeviceView(key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  deviceView === key
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Preview content — scales the entire portfolio to fit the device frame */}
          <div className="flex-1 relative overflow-hidden">
            {(() => {
              const isDesktop = deviceView === 'desktop';
              const scale = isDesktop ? 1 : DEVICE_WIDTHS[deviceView] / PORTFOLIO_NATURAL_WIDTH;

              if (isDesktop) {
                return (
                  <div key="desktop" style={{ position: 'absolute', inset: 0, overflow: 'auto', transform: 'scale(1)' }}>
                    <theme.Portfolio data={data} />
                  </div>
                );
              }

              return (
                <div key={deviceView} style={{ position: 'absolute', inset: 0, overflow: 'hidden', display: 'flex', justifyContent: 'center' }}>
                  <div
                    style={{
                      width: PORTFOLIO_NATURAL_WIDTH,
                      transformOrigin: 'top center',
                      transform: `scale(${scale})`,
                      boxShadow: '0 0 0 1px hsl(var(--border)), 0 4px 24px rgba(0,0,0,0.08)',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}
                  >
                    <theme.Portfolio data={data} />
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}
