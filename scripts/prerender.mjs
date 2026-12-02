// Prerender every route to static HTML after `vite build` and `vite build --ssr`.
// Usage: node scripts/prerender.mjs [clientDistDir] [ssrDir]
// Output: dist/index.html, dist/portfolio/index.html, ..., dist/404.html
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve(process.argv[2] || 'dist')
const ssrDir = path.resolve(process.argv[3] || 'dist-ssr')
const ORIGIN = 'https://www.reliable.consulting'

const { render, routes, meta, githubRepos } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(url, { is404 = false } = {}) {
  const m = meta(is404 ? '/__404__' : url)
  const canonical = `${ORIGIN}${url === '/' ? '/' : url}`
  let html = template.replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`)
  const swap = (re, to) => {
    if (!re.test(html)) throw new Error(`prerender: template is missing ${re}`)
    html = html.replace(re, to)
  }
  swap(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
  swap(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(m.description)}">`)
  swap(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(m.title)}">`)
  swap(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(m.description)}">`)
  swap(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(m.title)}">`)
  swap(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(m.description)}">`)
  if (!is404) {
    swap(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${canonical}">`)
    swap(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${canonical}">`)
  }
  // 404 page and draft placeholders stay out of search engines.
  if (is404 || m.noindex) html = html.replace('</head>', '  <meta name="robots" content="noindex">\n</head>')
  return html
}

// Snapshot of GitHub repo details for the repo cards (see src/components/GitHubRepos.jsx).
// Never fails the build: repos that can't be fetched are left out and the cards use their static text.
// Set GITHUB_TOKEN in CI for a higher rate limit.
const snapshot = {}
for (const { repo } of githubRepos) {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { 'User-Agent': 'reliable-consulting-build', ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) },
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const d = await res.json()
    snapshot[repo] = { description: d.description, language: d.language, stargazers_count: d.stargazers_count, pushed_at: d.pushed_at }
  } catch (e) {
    console.warn(`prerender: could not fetch ${repo} (${e.message}); using static text`)
  }
}
fs.writeFileSync(path.join(dist, 'github-repos.json'), JSON.stringify(snapshot))

for (const url of routes) {
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(url))
}
// GitHub Pages serves 404.html for unknown URLs; it is also a real prerendered page, with the app taking over.
fs.writeFileSync(path.join(dist, '404.html'), page('/__404__', { is404: true }))
console.log(`prerendered ${routes.length} routes + 404.html into ${dist}`)
