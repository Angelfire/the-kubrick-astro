import rss from "@astrojs/rss"
import type { APIRoute } from "astro"
import MarkdownIt from "markdown-it"
import sanitizeHtml from "sanitize-html"

import { getSortedPosts } from "@/lib/utils"
import { siteConfig } from "@/site.config"

const parser = new MarkdownIt()

export const GET: APIRoute = async ({ site }) => {
  const posts = await getSortedPosts()

  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: site ?? "",
    items: posts.map(post => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: [post.data.category, ...(post.data.tags ?? [])],
      content: sanitizeHtml(parser.render(post.body ?? "")),
      link: `/blog/${post.id}/`,
    })),
  })
}
