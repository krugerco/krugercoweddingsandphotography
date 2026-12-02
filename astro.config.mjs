import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Change SITE once the domain is decided (used for canonical URLs, sitemap and schema).
export const SITE = process.env.SITE_URL || "https://krugercoweddings.com";

export default defineConfig({
  site: SITE,
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap()],
  image: { responsiveStyles: false },
});
