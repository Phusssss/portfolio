import { ThemePlugin } from "@/types";
import { manifest } from "./manifest";
import { Editor } from "./editor";
import { Preview } from "./preview";
import { Portfolio } from "./portfolio";

export const informationTechnologyModernTheme: ThemePlugin = {
  manifest,
  Editor,
  Preview,
  Portfolio,
};

export default informationTechnologyModernTheme;
