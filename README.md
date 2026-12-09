# Kubrick for Astro

The classic **Kubrick** theme, the default WordPress theme for years, rebuilt as a fast, modern blog theme for [Astro](https://astro.build).

**[Live demo](https://the-kubrick-astro.vercel.app)**

![Kubrick for Astro: home page with posts and sidebar](.github/screenshot.png)

## Features

- ✅ The original Kubrick look: blue header, centered page and sidebar
- ✅ Markdown & MDX support, with syntax highlighting and copy-to-clipboard code blocks
- ✅ Categories, tags and paginated archives
- ✅ Static pages listed automatically in the sidebar
- ✅ Image optimization (WebP, responsive `srcset`)
- ✅ SEO-friendly: canonical URLs, Open Graph and Twitter cards
- ✅ RSS feed, sitemap and `robots.txt`
- ✅ View transitions with `<ClientRouter />`
- ✅ Tailwind CSS v4 and TypeScript

## Getting started

Requires **Node.js 22.23.4 or later**.

Create a new project from this theme:

```sh
npm create astro@latest -- --template Angelfire/the-kubrick-astro
```

Or with pnpm:

```sh
pnpm create astro@latest --template Angelfire/the-kubrick-astro
```

Then start the dev server:

```sh
cd your-project
pnpm install
pnpm dev
```

## Customization

### Site settings

Edit `src/site.config.ts`:

| Option           | Description                                                                |
| :--------------- | :------------------------------------------------------------------------- |
| `url`            | Your final deployed URL. Used for canonical URLs, sitemap, RSS and images. |
| `author`         | Author name for the `<meta name="author">` tag.                            |
| `title`          | Blog title, shown in the header and the footer.                            |
| `description`    | Tagline under the title and default meta description.                      |
| `lang`           | Language of the site (`<html lang>`).                                      |
| `ogLocale`       | Open Graph locale, e.g. `en_US`.                                           |
| `paginationSize` | Number of posts per page on the home page.                                 |

In the same file, `CATEGORIES` lists the categories a post can use and `BLOGROLL` the links shown in the sidebar (leave it empty to hide that section).

### Writing posts

Add Markdown (`.md`) or MDX (`.mdx`) files to `src/content/blog/`. The file name becomes the URL (`/blog/<file-name>/`).

```md
---
title: "My first post"
description: "A short summary used in meta tags and the RSS feed"
pubDate: "Jul 08 2022"
heroImage: "../../assets/blog/my-image.jpg" # optional
tags: ["astro", "blog"] # optional
category: "Category 1" # must be one of CATEGORIES
---

Your content here.
```

Put images in `src/assets/` and reference them with a **relative path** so Astro can optimize them.

### Pages

Add Markdown files to `src/content/page/`. They are published at `/page/<file-name>/` and listed in the sidebar.

### Styles

Colors and fonts are defined as Tailwind theme variables in `src/styles/global.css`. The same file holds the `prose-kubrick` styles used for post and page content; see the [Typography](https://the-kubrick-astro.vercel.app/blog/typography/) post for how every element looks.

### Social image

The default Open Graph image is `src/assets/open-graph.jpg`. Posts with a `heroImage` use it instead.

## Commands

All commands are run from the root of the project:

| Command             | Action                                           |
| :------------------ | :----------------------------------------------- |
| `pnpm install`      | Installs dependencies                            |
| `pnpm dev`          | Starts local dev server at `localhost:4321`      |
| `pnpm build`        | Type-checks and builds your site to `./dist/`    |
| `pnpm preview`      | Preview your build locally, before deploying     |
| `pnpm lint`         | Lints and checks formatting with Biome           |
| `pnpm format`       | Fixes lint and formatting issues with Biome      |
| `pnpm astro ...`    | Run CLI commands like `astro add`, `astro check` |

## Credits

Based on the design of [Kubrick](https://wordpress.org/themes/default/), the WordPress default theme by Michael Heilemann. This is an independent port to Astro, not affiliated with WordPress or its authors.

## License

[MIT](LICENSE) © Andrés Bedoya
