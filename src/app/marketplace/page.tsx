"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { getAllThemes, getThemesByCategory, getIndustries } from "@/lib/themes";
import { ensureThemesRegistered } from "@/core/theme-loader/client";
import { createPortfolio } from "@/core/firestore/portfolio";
import { slugify, generateId } from "@/lib/helpers";
import { useAppStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { ThemeManifest } from "@/types";

export default function MarketplacePage() {
  const [themes, setThemes] = useState<ThemeManifest[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<"worker" | "student">("worker");
  const [selectedTheme, setSelectedTheme] = useState<ThemeManifest | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [creating, setCreating] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const { user } = useAuth();
  const router = useRouter();
  const { addPortfolio } = useAppStore();

  useEffect(() => {
    async function loadThemes() {
      try {
        ensureThemesRegistered();
        const allThemes = await getAllThemes();
        setThemes(allThemes);
      } catch (error) {
        console.error("Failed to load themes:", error);
      } finally {
        setLoading(false);
      }
    }
    loadThemes();
  }, []);

  const filteredThemes = getThemesByCategory(themes, selectedCategory);
  const industries = getIndustries(filteredThemes);

  async function handleCreatePortfolio() {
    if (!selectedTheme || !user || !title || !slug) return;
    
    setCreating(true);
    try {
      const portfolio = await createPortfolio({
        uid: user.uid,
        themeId: selectedTheme.id,
        themeVersion: selectedTheme.version,
        title,
        slug: slugify(slug),
        data: {},
      });
      addPortfolio(portfolio);
      router.push(`/portfolio/${portfolio.id}/edit`);
    } catch (error) {
      console.error("Failed to create portfolio:", error);
    } finally {
      setCreating(false);
    }
  }

  function handleTitleChange(value: string) {
    setTitle(value);
    setSlug(slugify(value));
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Theme Marketplace</h1>
        <p className="text-muted-foreground">
          Choose a theme for your portfolio
        </p>
      </div>

      <div className="flex gap-4 mb-8">
        <Button
          variant={selectedCategory === "worker" ? "default" : "outline"}
          onClick={() => setSelectedCategory("worker")}
        >
          Working Professionals
        </Button>
        <Button
          variant={selectedCategory === "student" ? "default" : "outline"}
          onClick={() => setSelectedCategory("student")}
        >
          Students
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p>Loading themes...</p>
        </div>
      ) : filteredThemes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No themes available yet. Add themes to the themes directory.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {industries.map((industry) => (
            <div key={industry}>
              <h2 className="text-xl font-semibold mb-4 capitalize">{industry}</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {getThemesByCategory(
                  filteredThemes.filter((t) => t.industry === industry),
                  selectedCategory
                ).map((theme) => (
                  <Card
                    key={theme.id}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => {
                      setSelectedTheme(theme);
                      setTitle("");
                      setSlug("");
                    }}
                  >
                    <CardHeader>
                      <div className="aspect-video bg-muted rounded-md mb-2" />
                      <CardTitle>{theme.name}</CardTitle>
                      <CardDescription>{theme.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        {theme.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={!!selectedTheme} onOpenChange={() => setSelectedTheme(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Portfolio with {selectedTheme?.name}</DialogTitle>
            <DialogDescription>
              Give your portfolio a title and we'll create it for you.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium">Portfolio Title</label>
              <Input
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="My Portfolio"
              />
            </div>
            <div>
              <label className="text-sm font-medium">URL Slug</label>
              <Input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="my-portfolio"
              />
            </div>
            <Button
              className="w-full"
              onClick={handleCreatePortfolio}
              disabled={!title || !slug || creating}
            >
              {creating ? "Creating..." : "Create Portfolio"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
