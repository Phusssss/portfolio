import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";
import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

function toPascalCase(str: string): string {
  return str
    .split(/[-_\s]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
}

function toCamelCase(str: string): string {
  const pascal = toPascalCase(str);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
}

function toKebabCase(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const manifestTemplate = (name: string, category: string, industry: string, id: string) => `import { ThemeManifest } from "@/types";

export const manifest: ThemeManifest = {
  id: "${id}",
  name: "${name}",
  description: "A ${category} theme for ${industry} professionals",
  version: "1.0.0",
  category: "${category}",
  industry: "${toKebabCase(industry)}",
  author: "Portfolio Builder",
  cover: "/themes/${id}/cover.png",
  demo: "/themes/${id}/demo",
  tags: ["modern", "professional"],
};
`;

const typesTemplate = (pascalName: string) => `export interface ${pascalName}Data {
  profile: {
    name: string;
    title: string;
    avatar: string;
    bio: string;
    location: string;
    email: string;
    phone: string;
  };
  social: {
    github: string;
    linkedin: string;
    twitter: string;
    website: string;
  };
  skills: string[];
  experience: {
    company: string;
    position: string;
    duration: string;
    description: string;
  }[];
}

export const defaultData: ${pascalName}Data = {
  profile: {
    name: "John Doe",
    title: "Professional",
    avatar: "",
    bio: "Passionate professional with experience in ${industry}.",
    location: "City, Country",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
  },
  social: {
    github: "",
    linkedin: "",
    twitter: "",
    website: "",
  },
  skills: ["Skill 1", "Skill 2", "Skill 3"],
  experience: [
    {
      company: "Company Name",
      position: "Position",
      duration: "2020 - Present",
      description: "Description of your role.",
    },
  ],
};
`;

const editorTemplate = `"use client";

import { ${toCamelCase("default")}Data } from "./types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EditorProps } from "@/types";

export function Editor({ data, onChange }: EditorProps) {
  const themeData = (data as ${toCamelCase("default")}Data) || ${toCamelCase("default")}Data;

  function updateProfile(field: string, value: string) {
    onChange({
      ...themeData,
      profile: { ...themeData.profile, [field]: value },
    });
  }

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-semibold mb-3">Profile</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium">Name</label>
            <Input
              value={themeData.profile.name}
              onChange={(e) => updateProfile("name", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Title</label>
            <Input
              value={themeData.profile.title}
              onChange={(e) => updateProfile("title", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Bio</label>
            <Textarea
              value={themeData.profile.bio}
              onChange={(e) => updateProfile("bio", e.target.value)}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
`;

const previewTemplate = `"use client";

import { ${toCamelCase("default")}Data } from "./types";
import { PreviewProps } from "@/types";

export function Preview({ data }: PreviewProps) {
  const themeData = (data as ${toCamelCase("default")}Data) || ${toCamelCase("default")}Data;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h1 className="text-2xl font-bold">{themeData.profile.name}</h1>
      <p className="text-gray-600">{themeData.profile.title}</p>
      <p className="mt-4">{themeData.profile.bio}</p>
    </div>
  );
}
`;

const portfolioTemplate = `"use client";

import { ${toCamelCase("default")}Data } from "./types";
import { PortfolioProps } from "@/types";

export function Portfolio({ data }: PortfolioProps) {
  const themeData = (data as ${toCamelCase("default")}Data) || ${toCamelCase("default")}Data;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl font-bold">{themeData.profile.name}</h1>
          <p className="text-xl mt-2">{themeData.profile.title}</p>
          <p className="mt-4 text-white/90">{themeData.profile.bio}</p>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-6 py-12">
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {themeData.skills.map((skill) => (
              <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-4">Experience</h2>
          {themeData.experience.map((exp, index) => (
            <div key={index} className="border-l-4 border-blue-500 pl-6 py-2 mb-4">
              <h3 className="text-xl font-semibold">{exp.position}</h3>
              <p className="text-gray-600">{exp.company} • {exp.duration}</p>
              <p className="text-gray-700 mt-2">{exp.description}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
`;

const demoTemplate = `import { defaultData } from "./types";

export const demo = defaultData;
`;

function indexTemplate(pascalName: string, id: string) {
  const camelTheme = `${toCamelCase(pascalName)}Theme`;
  return `import { ThemePlugin } from "@/types";
import { manifest } from "./manifest";
import { Editor } from "./editor";
import { Preview } from "./preview";
import { Portfolio } from "./portfolio";

export const ${camelTheme}: ThemePlugin = {
  manifest,
  Editor,
  Preview,
  Portfolio,
};

export default ${camelTheme};
`;
}

async function main() {
  console.log("🎨 Theme Generator\n");
  
  const category = await ask("Category (worker/student): ");
  const industry = await ask("Industry (e.g., information-technology, marketing): ");
  const name = await ask("Theme name (e.g., Modern Tech, Creative Design): ");
  
  const kebabId = toKebabCase(`${category}-${industry}-${name}`);
  const pascalName = toPascalCase(`${industry} ${name}`);
  
  const themeDir = join(process.cwd(), "themes", category, kebabId);
  
  if (existsSync(themeDir)) {
    console.log(`\n❌ Theme already exists at: ${themeDir}`);
    rl.close();
    return;
  }
  
  console.log(`\n📁 Creating theme: ${kebabId}`);
  console.log(`📂 Location: ${themeDir}\n`);
  
  mkdirSync(join(themeDir, "components"), { recursive: true });
  mkdirSync(join(themeDir, "animations"), { recursive: true });
  mkdirSync(join(themeDir, "assets"), { recursive: true });
  mkdirSync(join(themeDir, "hooks"), { recursive: true });
  
  writeFileSync(join(themeDir, "manifest.ts"), manifestTemplate(name, category, industry, kebabId));
  writeFileSync(join(themeDir, "types.ts"), typesTemplate(pascalName));
  writeFileSync(join(themeDir, "editor.tsx"), editorTemplate);
  writeFileSync(join(themeDir, "preview.tsx"), previewTemplate);
  writeFileSync(join(themeDir, "portfolio.tsx"), portfolioTemplate);
  writeFileSync(join(themeDir, "demo.ts"), demoTemplate);
  writeFileSync(join(themeDir, "index.ts"), indexTemplate(pascalName, kebabId));
  
  console.log("✅ Theme created successfully!\n");
  console.log("Files created:");
  console.log("  - manifest.ts");
  console.log("  - types.ts");
  console.log("  - editor.tsx");
  console.log("  - preview.tsx");
  console.log("  - portfolio.tsx");
  console.log("  - demo.ts");
  console.log("  - index.ts");
  console.log("  - components/");
  console.log("  - animations/");
  console.log("  - assets/");
  console.log("  - hooks/\n");
  
  console.log(`Next steps:`);
  console.log(`1. Register the theme in src/core/theme-loader/registry.ts`);
  console.log(`2. Edit the types and components for your theme`);
  
  rl.close();
}

main().catch(console.error);
