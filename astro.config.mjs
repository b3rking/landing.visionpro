// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import react from "@astrojs/react";

import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  output: "server",
  integrations: [react()],

  adapter: node({
    mode: "standalone",
  }),

  // Self-hosted fonts via the Fontsource provider: downloaded and cached at
  // build time, served from this site - no runtime Google Fonts request. One
  // file per family: Saira Condensed 800 for display, Albert Sans and
  // JetBrains Mono as variable fonts.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Saira Condensed",
      cssVariable: "--font-saira-condensed",
      weights: [800],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Albert Sans",
      cssVariable: "--font-albert-sans",
      weights: ["100 900"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      weights: ["100 800"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["monospace"],
    },
  ],
});
