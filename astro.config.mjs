import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  // User site: the repository must be named DrusZeero.github.io to be served at the root.
  site: "https://druszeero.github.io",
  integrations: [mdx(), sitemap(), tailwind()],
});
