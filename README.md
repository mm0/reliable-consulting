# Reliable Consulting - Portfolio Site

Portfolio and consulting site for Matt Margolin, at https://www.reliable.consulting. A React 18 single-page app built with Vite, with every route prerendered to static HTML at build time and hosted on GitHub Pages.

## Development

Needs Node 18 or newer (Vite 5).

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:3000` and renders client-side only (no prerender).

## Build

```bash
npm run build
```

This runs three steps (the same ones `deploy.sh` runs explicitly):

1. `vite build` builds the client bundle into `dist/`.
2. `vite build --ssr src/entry-server.jsx --outDir dist-ssr` builds a server bundle used only for prerendering. `dist-ssr/` is git-ignored.
3. `node scripts/prerender.mjs` renders every route to its own HTML file (`dist/portfolio/index.html`, `dist/results/aws-cost/index.html`, ...) with per-page title, description, canonical URL and Open Graph tags, plus a real `dist/404.html`. The browser then hydrates the page.

Adding a page needs no extra step: routes are collected from `src/entry-server.jsx` (static pages, `projectData`, `caseStudies`).

## Deployment

- CI (Jenkins, `deployReliableConsulting()`) builds with the `Dockerfile` and publishes `dist/` to GitHub Pages.
- `deploy.sh` does the same by hand: build, prerender, restore `CNAME` and `.nojekyll`, then push `dist/` to `gh-pages`.
- Do not overwrite `dist/404.html` with a copy of `index.html`. It is a prerendered page, so unknown URLs still show a proper 404 with the app taking over.

## Content

Most content is plain data, not markup:

| File | What it controls |
|---|---|
| `src/data/resume.json` | Resume, timeline, tech stack. **Synced from the resume-latex repo by CI. Do not edit here.** |
| `src/data/portfolio.js` | Portfolio cards, filters and order (the home carousel follows this order) |
| `src/data/projects.js` | Project detail pages (role, tech, description, screenshots) |
| `src/data/caseStudies.js` | Case study pages. `draft: true` makes a "Coming soon" placeholder (noindexed, not in the sitemap) |
| `src/data/upwork.js` | Upwork reviews. Totals and insight counts are in `src/components/Upwork.jsx` |
| `src/components/Contributions.jsx` | PRs to other projects, with merged / incorporated / open status |
| `src/data/githubRepos.js` | Repos shown as GitHub cards. Details (description, language, stars, last push) are fetched at build time into `dist/github-repos.json`, so visitors never call GitHub's API. Set `GITHUB_TOKEN` in CI for a higher rate limit. If a fetch fails the build continues and the card uses its static text. |

Images are WebP where size matters. Keep screenshots at most 1600px wide.

## Features

- React 18 with React Router, prerendered and hydrated
- Own design system in `src/site.css` (no CSS framework): dark and light themes, a manual toggle, and a default that follows local time (light 7am to 7pm)
- Home: hero, vertical scroll-snap carousel, services, stats linking to case studies, tech stack, Upwork reviews, GitHub cards
- Portfolio with filters, project pages with screenshot galleries, case studies, links page with open-source contributions
- Scheduling via Calendly, resume PDFs
- `public/robots.txt`, `public/sitemap.xml` (update both when adding public pages), share preview image at `public/img/og.png`

## Project Structure

```
├── src/
│   ├── components/      # React components
│   ├── data/            # Content: resume, portfolio, projects, case studies, reviews
│   ├── App.jsx          # Routes
│   ├── main.jsx         # Client entry (hydrates prerendered HTML)
│   ├── entry-server.jsx # Server entry + per-page SEO metadata, used for prerender
│   ├── site.css         # Design system and all styles
│   └── useReveal.js     # Scroll-reveal hook
├── scripts/
│   └── prerender.mjs    # Writes static HTML for every route
├── public/              # Copied as-is: fonts, icons, images, PDFs, robots.txt, sitemap.xml
├── dist/                # Build output (committed; CI regenerates it)
├── index.html           # HTML template
└── vite.config.js
```
