interface SiteConfig {
  /** Final deployed URL, used for canonical URLs, the sitemap, RSS and social images. */
  url: string
  author: string
  title: string
  /** Shown under the title in the header and used as the default meta description. */
  description: string
  /** Value of `<html lang>`. */
  lang: string
  /** Open Graph locale, e.g. "en_US". */
  ogLocale: string
  /** Number of posts per page on the home page. */
  paginationSize: number
}

export const siteConfig: SiteConfig = {
  url: "https://the-kubrick-astro.vercel.app",
  author: "Your Name",
  title: "Astro Kubrick Blog",
  description: "The classic Kubrick theme from WordPress, rebuilt for Astro.",
  lang: "en",
  ogLocale: "en_US",
  paginationSize: 4,
}

// Allowed values for the `category` field of blog posts
export const CATEGORIES = [
  "Category 1",
  "Category 2",
  "Category 3",
  "Category 4",
  "Category 5",
] as const

// Links shown in the "Blogroll" section of the sidebar (leave empty to hide it)
export const BLOGROLL: ReadonlyArray<{ title: string; url: string }> = [
  {
    title: "Astro",
    url: "https://astro.build",
  },
  {
    title: "Astro Docs",
    url: "https://docs.astro.build",
  },
  {
    title: "Astro Themes",
    url: "https://astro.build/themes",
  },
]
