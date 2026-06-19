"use client";

import { registerAllThemes } from "./registry";

export { loadTheme, registerTheme, getRegisteredThemes, getAllManifests } from "./index";
export { registerAllThemes } from "./registry";

let initialized = false;

export function ensureThemesRegistered() {
  if (!initialized) {
    registerAllThemes();
    initialized = true;
  }
}
