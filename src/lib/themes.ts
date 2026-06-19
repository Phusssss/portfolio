import { ThemeManifest } from "@/types";

export async function getAllThemes(): Promise<ThemeManifest[]> {
  try {
    const manifests = await import("@/core/theme-loader").then((m) =>
      m.getAllManifests()
    );
    return manifests;
  } catch (error) {
    console.error("Failed to load themes:", error);
    return [];
  }
}

export function getThemesByCategory(
  themes: ThemeManifest[],
  category: "worker" | "student"
): ThemeManifest[] {
  return themes.filter((theme) => theme.category === category);
}

export function getThemesByIndustry(
  themes: ThemeManifest[],
  industry: string
): ThemeManifest[] {
  return themes.filter((theme) => theme.industry === industry);
}

export function getIndustries(themes: ThemeManifest[]): string[] {
  const industries = new Set(themes.map((theme) => theme.industry));
  return Array.from(industries).sort();
}
