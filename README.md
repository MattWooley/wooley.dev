# wooley.dev

Matthew Wooley's site. It's built with Astro 7 and strict TypeScript, and deployed by Cloudflare Pages from `master`. Every other branch gets a preview at `<branch>.wooleydev.pages.dev`.

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # astro check (strictest TS), then a static build into dist/
npm run preview
```

## What's where

| Change | Edit |
|---|---|
| Name, title, tagline, about text, email, LinkedIn | `src/data/profile.ts` |
| Jobs (dates are `YYYY-MM`; `end: null` means current) | `src/data/experience.yaml` |
| Home-page Praxent cards | `src/data/work.yaml` |
| Home-page home-project cards (public: no addresses or device details) | `src/data/projects.yaml` |
| Home-page highlight cards | `src/data/highlights.yaml` |
| Education, certifications (badge image + verify link), skills | `src/data/*.yaml` |
| Blog posts (one Markdown file each; the file name is the URL) | `src/content/blog/*.md` |
| Field types and validation for all the above | `src/content.config.ts` (Zod schemas; a bad date fails the build) |
| Social cards (`/og/<page>.png` and `/og/blog-<post>.png`, rendered at build time) | `src/lib/og.ts` |
| Colours, layout, print styles | `src/styles/global.css` |
| Security headers, CSP, caching | `public/_headers` |
| The only JavaScript (theme toggle, print button) | `public/site.js` |
| CI budgets | `lighthouserc.json`, `.github/workflows/ci.yml` |

## Adding a blog post

Create `src/content/blog/<slug>.md`. It publishes at `/blog/<slug>/` when it reaches `master`.

```yaml
---
title: What the post is called
description: One or two sentences for the blog index, search results and the feed.
started: 2026-12-22 # optional: when work on the project began
published: 2026-12-23 # the day it's posted
updated: 2026-12-30 # optional
---
```

- The blog page is ordered by `started`, or by `published` for a post without one, and that's the date shown. The feed and search engines always get `published`.
- The index, the RSS feed (`/blog/rss.xml`), the sitemap and the social card pick it up by themselves.
- Images go in `src/assets/blog/<slug>/`. Link them with a relative path and Astro resizes them. Strip the metadata from screenshots first.
- This repo and its branch previews are public, so a draft on a branch can be read by anyone who finds it.

## Guarantees CI enforces

- `astro check` passes under `astro/tsconfigs/strictest`.
- Lighthouse scores: performance ≥ 95, accessibility 100, best practices ≥ 95, SEO 100, on every page.
- No broken internal links.

## Notes

- **No third-party requests.** The font is self-hosted through Astro's Fonts API, with a metric-matched fallback so text doesn't shift. The AWS badge is a local copy.
- **The CSP is `script-src 'self'`.** Adding analytics or embeds means editing `public/_headers` first.
- **`security.txt` expires 2027-10-01.** Bump it before then.
