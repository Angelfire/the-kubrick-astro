import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

import { CATEGORIES } from "@/site.config"

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Transform string to Date object
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      // Local image, optimized by astro:assets
      heroImage: image().optional(),
      tags: z.array(z.string()).optional(),
      category: z.enum(CATEGORIES),
    }),
})

const pageCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/page" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
})

export const collections = {
  blog: blogCollection,
  page: pageCollection,
}
