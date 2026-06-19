export interface ThemeManifest {
  id: string;
  name: string;
  description: string;
  version: string;
  category: "worker" | "student";
  industry: string;
  author: string;
  cover: string;
  demo: string;
  tags: string[];
}

export interface ThemePlugin {
  manifest: ThemeManifest;
  Editor: React.ComponentType<EditorProps>;
  Preview: React.ComponentType<PreviewProps>;
  Portfolio: React.ComponentType<PortfolioProps>;
}

export interface EditorProps {
  data: Record<string, any>;
  onChange: (data: Record<string, any>) => void;
}

export interface PreviewProps {
  data: Record<string, any>;
}

export interface PortfolioProps {
  data: Record<string, any>;
}

export interface Portfolio {
  id: string;
  uid: string;
  themeId: string;
  themeVersion: string;
  title: string;
  slug: string;
  data: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
  createdAt: Date;
}
