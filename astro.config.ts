import mdx from "@astrojs/mdx"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"

import { defineConfig } from "astro/config"

import { siteConfig } from "./src/site.config"

// https://astro.build/config
export default defineConfig({
  site: siteConfig.url,
  integrations: [sitemap(), mdx()],
  markdown: {
    shikiConfig: {
      theme: "one-dark-pro",
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
