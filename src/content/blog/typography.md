---
title: "Typography"
description: "A visual reference of every text element in the theme: headings, emphasis, quotes, lists, code, tables and more."
pubDate: "Dec 09 2026"
tags: ["markdown", "typography"]
category: "Category 5"
---

This post shows how every common text element looks with the theme. Use it as a visual reference when writing your own posts. Text can be **bold**, *italic*, ***bold and italic***, ~~strikethrough~~ or `inline code`, and it can include [links](https://astro.build) to other pages.

# Heading 1

## Heading 2

### Heading 3

#### Heading 4

##### Heading 5

###### Heading 6

## Paragraphs

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

## Blockquotes

> Design is not just what it looks like and feels like. Design is how it works.

> The best way to predict the future is to invent it.
>
> — Alan Kay

> Blockquotes can be nested:
>
> > And contain **formatted** text, `code` and [links](https://astro.build).

## Lists

### Unordered

- First item
- Second item
- Third item

### Ordered

1. Install the theme
2. Edit `src/site.config.ts`
3. Write your first post

### Nested

- Fruits
  - Apples
  - Oranges
- Vegetables
  1. Carrots
  2. Potatoes

### Task list

- [x] Pick a theme
- [x] Customize it
- [ ] Publish the blog

## Code

Inline code looks like `const greeting = "Hello"`, and keyboard shortcuts like <kbd>Ctrl</kbd> + <kbd>C</kbd>.

```js
// JavaScript
function greet(name) {
  return `Hello, ${name}!`
}

console.log(greet("Kubrick"))
```

```ts
// TypeScript
interface Post {
  title: string
  pubDate: Date
  tags?: string[]
}
```

```css
/* CSS */
.header {
  background: linear-gradient(to bottom, #5ea5e3, #3974ae);
}
```

```sh
# Shell
pnpm create astro@latest --template Angelfire/the-kubrick-astro
```

## Tables

| Element    | Markdown           | Supported |
| :--------- | :----------------- | :-------: |
| Bold       | `**text**`         |    ✅     |
| Italic     | `*text*`           |    ✅     |
| Strike     | `~~text~~`         |    ✅     |
| Footnote   | `[^1]`             |    ✅     |

## Horizontal rule

Text above the rule.

---

Text below the rule.

## Other elements

- Abbreviation: <abbr title="Graphics Interchange Format">GIF</abbr>
- Subscript: H<sub>2</sub>O
- Superscript: x<sup>2</sup> + y<sup>2</sup>
- Highlight: <mark>highlighted text</mark>

<details>
<summary>Click to expand</summary>

Hidden content revealed with `<details>` and `<summary>`.

</details>

Footnotes add a reference like this one[^3] and list the notes at the end of the post.

Kubrick was the default WordPress theme for years.[^1] This port keeps its classic look.[^2]

[^1]: It was created by Michael Heilemann.
[^2]: Rebuilt with Astro and Tailwind CSS.
[^3]: Footnotes are numbered automatically.
