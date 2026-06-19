import { ThemePlugin } from "@/types";
import { manifest } from "./manifest";
import { Editor } from "./editor";
import { Preview } from "./preview";
import { Portfolio } from "./portfolio";

export const automotiveTechModernTheme: ThemePlugin = {
  manifest,
  Editor,
  Preview,
  Portfolio,
};

export default automotiveTechModernTheme;
