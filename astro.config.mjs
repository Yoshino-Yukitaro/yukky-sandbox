import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";

import react from "@astrojs/react";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  integrations: [mdx(), react(), icon()],
  site: "https://yukky-sandbox.dev/",
  // Astro 7 でデフォルトが 'jsx' に変わり要素間の空白が除去されるため、従来の挙動を維持する
  compressHTML: true,
  vite: {
    optimizeDeps: {
      exclude: ["fsevents"],
    },
  },
  build: {
    inlineStylesheets: "auto",
  },
  prefetch: {
    defaultStrategy: "viewport",
    prefetchAll: false,
  },
});
