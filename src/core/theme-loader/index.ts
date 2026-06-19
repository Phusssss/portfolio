import { ThemeManifest, ThemePlugin } from "@/types";

type ThemeLoader = () => Promise<ThemePlugin>;

const themeRegistry: Map<string, ThemeLoader> = new Map();

export function registerTheme(id: string, loader: ThemeLoader) {
  themeRegistry.set(id, loader);
}

export async function loadTheme(id: string): Promise<ThemePlugin | null> {
  const loader = themeRegistry.get(id);
  if (!loader) {
    console.error(`Theme not found: ${id}`);
    return null;
  }
  return loader();
}

export function getRegisteredThemes(): string[] {
  return Array.from(themeRegistry.keys());
}

export async function getAllManifests(): Promise<ThemeManifest[]> {
  const manifests: ThemeManifest[] = [];
  
  for (const [id, loader] of themeRegistry) {
    try {
      const theme = await loader();
      manifests.push(theme.manifest);
    } catch (error) {
      console.error(`Failed to load theme manifest for ${id}:`, error);
    }
  }
  
  return manifests;
}
