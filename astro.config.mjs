import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://mihirshiroya.github.io",
  base: "/learny",
  integrations: [sitemap()],
});
