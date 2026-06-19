import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join, basename } from "path";

function findThemes(dir: string): string[] {
  const themes: string[] = [];
  const entries = readdirSync(dir);
  
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    
    if (stat.isDirectory()) {
      if (existsSync(join(fullPath, "manifest.ts"))) {
        themes.push(fullPath);
      } else {
        themes.push(...findThemes(fullPath));
      }
    }
  }
  
  return themes;
}

function existsSync(path: string) {
  try {
    statSync(path);
    return true;
  } catch {
    return false;
  }
}

function toCamelCase(str: string): string {
  return str
    .split(/[-_\s]+/)
    .map((word, index) => {
      if (index === 0) return word.toLowerCase();
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join("");
}

function main() {
  const themesDir = join(process.cwd(), "themes");
  const themePaths = findThemes(themesDir);
  
  let registryContent = `import { registerTheme } from "./index";

export function registerAllThemes() {
`;
  
  for (const themePath of themePaths) {
    const relativePath = themePath.replace(themesDir + "/", "");
    const id = relativePath.replace(/\//g, "-");
    const importPath = `@/themes/${relativePath}`;
    
    registryContent += `  registerTheme(
    "${id}",
    () => import("${importPath}").then((m) => m.default)
  );
`;
  }
  
  registryContent += `}
`;
  
  const registryPath = join(process.cwd(), "src/core/theme-loader/registry.ts");
  writeFileSync(registryPath, registryContent);
  
  console.log(`✅ Updated registry with ${themePaths.length} themes:`);
  for (const themePath of themePaths) {
    const relativePath = themePath.replace(themesDir + "/", "");
    console.log(`  - ${relativePath.replace(/\//g, "-")}`);
  }
}

main();
