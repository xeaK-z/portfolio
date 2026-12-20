# portfolio

My personal site: projects, books and a blog. Built with [Astro](https://astro.build) and deployed to GitHub Pages at **https://xeaK-z.github.io/portfolio/**.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321/portfolio/
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Editing content

| What                         | Where                       |
| ---------------------------- | --------------------------- |
| Name, intro, "What I'm doing", links | `src/config.ts`     |
| Projects (+ screenshots in `public/projects/`) | `src/data/projects.yaml` |
| Experience                   | `src/data/experience.yaml`  |
| Books                        | `src/data/books.yaml`       |
| Blog posts                   | `src/content/blog/*.md`     |
| Colors / styling             | `src/styles/global.css`     |

**New blog post:** add `src/content/blog/my-post.md`:

```md
---
title: My post
date: 2026-12-21
description: Optional one-line summary.
draft: false
---

Post body in Markdown.
```

**New book:** add an entry to `src/data/books.yaml` with `status` set to `reading`, `read` or `want-to-read`. Give it an `isbn` to pull the cover from Open Library, or set `cover` to an image URL or a file in `public/covers/`.

Content is validated at build time (see `src/content.config.ts`), so a missing title or a misspelled status fails the build with a clear error instead of breaking the page.

## Deploying

Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.

One-time setup: on GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
