// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";


export default defineConfig({
  site: "https://giucalio99.github.io",
  base: "/",
  vite: { plugins: [tailwindcss()] },
  integrations: [sitemap()],
});