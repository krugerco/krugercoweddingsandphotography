import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Change SITE once the domain is decided (used for canonical URLs, sitemap and schema).
export const SITE = process.env.SITE_URL || "https://krugercoweddings.com";

export default defineConfig({
  site: SITE,
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [
    sitemap({
      filter: (page) => !/\/404(\.html)?$/.test(page),
      // lastmod tells Google and AI crawlers when a page last changed (each deploy rebuilds every page).
      serialize: (item) => ({ ...item, lastmod: new Date().toISOString() }),
    }),
  ],
  image: { responsiveStyles: false },
});
