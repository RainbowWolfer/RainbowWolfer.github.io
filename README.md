# RainbowWolfer.github.io

My personal site — built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions.

## Develop

```powershell
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + static build into dist/
npm run preview   # serve dist/
```

## Content

| What | Where |
| --- | --- |
| Projects (timeline + featured cards) | `src/content/projects/*.md` (frontmatter only, `featured: true` gets a detail page) |
| Blog posts | `src/content/blog/en/*.md` and `src/content/blog/zh/*.md` (same file name = translations) |
| UI text (English / Chinese) | `src/i18n/ui.ts` |
| Name, email, GitHub, avatar | `src/lib/site.ts`, `public/avatar.png` |
| Theme colors | `src/styles/global.css` |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`.
In the repository settings, **Pages → Source** must be set to **GitHub Actions**.

The previous 2022 single-page site is kept under the `legacy-2022` tag.
