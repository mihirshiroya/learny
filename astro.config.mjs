import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: process.env.NETLIFY === "true" ? process.env.URL : "https://mihirshiroya.github.io",
  base: process.env.NETLIFY === "true" ? "/" : "/learny",
  integrations: [sitemap()],
});
