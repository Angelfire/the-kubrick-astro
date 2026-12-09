import { type CollectionEntry, getCollection } from "astro:content"

export type Post = CollectionEntry<"blog">

type DateFormat = "short" | "long"

const dateFormatters: Record<DateFormat, Intl.DateTimeFormat> = {
  short: new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" }),
  long: new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
}

/**
 * Returns every blog post, newest first.
 */
export async function getSortedPosts(): Promise<Post[]> {
  const posts = await getCollection("blog")

  return posts.toSorted((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
}

/** Unique tags, sorted alphabetically. */
export function getUniqueTags(posts: Post[]): string[] {
  return [...new Set(posts.flatMap(post => post.data.tags ?? []))].sort()
}

/** Unique categories, sorted alphabetically. */
export function getUniqueCategories(posts: Post[]): string[] {
  return [...new Set(posts.map(post => post.data.category))].sort()
}

/**
 * Turns a category name into its URL segment, e.g. "Category 1" -> "category-1".
 */
export function getCategorySlug(category: string): string {
  return category.trim().toLowerCase().replace(/\s+/g, "-")
}

/**
 * Builds a plain-text excerpt from a Markdown/MDX body, cut on a word boundary.
 */
export function getExcerpt(body = "", maxLength = 210): string {
  const inlineCode: string[] = []

  const text = body
    .replace(/^\s*(import|export)\s.*$/gm, "") // MDX imports/exports
    .replace(/```[\s\S]*?```/g, "") // fenced code blocks
    .replace(/`([^`]+)`/g, (_, code: string) => `\uE000${inlineCode.push(code) - 1}\uE000`) // keep inline code
    .replace(/<[^>]+>/g, "") // HTML/JSX tags
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links -> link text
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "") // headings, quotes, list markers
    .replace(/[`*_~]/g, "") // inline formatting
    .replace(/\s+/g, " ")
    .replace(/\uE000(\d+)\uE000/g, (_, index: string) => inlineCode[Number(index)])
    .trim()

  if (text.length <= maxLength) return text

  const cut = text.slice(0, maxLength)
  const lastSpace = cut.lastIndexOf(" ")

  return `${lastSpace > 0 ? cut.slice(0, lastSpace) : cut}...`
}

/**
 * Formats a date as e.g. "July 8th 2022" (short) or "Friday, July 8th 2022" (long).
 */
export function formatDate(date: Date, format: DateFormat): string {
  return dateFormatters[format]
    .formatToParts(date)
    .map(part =>
      part.type === "day" ? part.value + getDaySuffix(Number.parseInt(part.value, 10)) : part.value
    )
    .join("")
    .replace(/,\s*$/, "")
}

/**
 * Returns the English ordinal suffix for a day of the month.
 */
export function getDaySuffix(day: number): string {
  const suffixes = ["th", "st", "nd", "rd"]
  const v = day % 100

  return suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]
}
