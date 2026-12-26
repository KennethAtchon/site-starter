import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import { site } from "./src/site.config";

export default defineConfig({
  site: site.url,
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    ssr: { external: ["@resvg/resvg-js"] },
  },
  markdown: { shikiConfig: { themes: { light: "github-light-high-contrast", dark: "github-dark" }, defaultColor: false } },
  fonts: [
    { provider: fontProviders.fontsource(), name: "Geist", cssVariable: "--font-site", weights: ["400 600"], styles: ["normal"], subsets: ["latin"], fallbacks: ["system-ui", "sans-serif"] },
    { provider: fontProviders.fontsource(), name: "Geist Mono", cssVariable: "--font-code", weights: ["400 500"], styles: ["normal"], subsets: ["latin"], fallbacks: ["ui-monospace", "monospace"] },
  ],
});
