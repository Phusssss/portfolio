import { ThemePlugin } from "@/types";
import { manifest } from "./manifest";
import { Editor } from "./editor";
import { Preview } from "./preview";
import { Portfolio } from "./portfolio";

export const y2kCreativePortfolioTheme: ThemePlugin = {
  manifest,
  Editor,
  Preview,
  Portfolio,
};

export default y2kCreativePortfolioTheme;
