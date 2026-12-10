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
  if (['/', '/about', '/resume'].includes(url)) {
    html = html.replace('</head>', () => `  <script type="application/ld+json">${jsonLd}</script>\n</head>`)
  }
  // 404 page and draft placeholders stay out of search engines.
  if (is404 || m.noindex) html = html.replace('</head>', '  <meta name="robots" content="noindex">\n</head>')
  return html
}

// Machine-readable resume for AI agents and scrapers: /resume.json, /llms.txt and JSON-LD,
// all built from the same synced data the pages use. Phone is left out of the public JSON.
const resume = JSON.parse(fs.readFileSync(new URL('../src/data/resume.json', import.meta.url), 'utf8'))
const full = (x) => !x.in || x.in.includes('full')
const jobs = resume.jobs.filter(full).map((j) => ({
  dates: j.dates, company: j.company, title: j.title, bullets: j.bullets.filter(full).map((b) => b.text),
}))
const skills = resume.skills.map((s) => ({
  label: s.label, items: s.items.filter((i) => typeof i === 'string' || full(i)).map((i) => i.text || i),
}))
const { phone, ...contact } = resume.contact
const education = (resume.education || []).filter(full).map(({ dates, school, degree, url }) => ({ dates, school, degree, url }))

fs.writeFileSync(path.join(dist, 'resume.json'), JSON.stringify({ tagline: resume.tagline, contact, skills, jobs, education }, null, 2))
fs.writeFileSync(path.join(dist, 'llms.txt'), [
  '# Matt Margolin',
  '',
  `> ${resume.tagline}`,
  '',
  `Structured data: ${ORIGIN}/resume.json`,
  `Resume PDF: ${ORIGIN}/MattMargolinResume-Full-ATS.pdf`,
  `LinkedIn: ${contact.linkedin.url}`,
  `GitHub: ${contact.github.url}`,
  '',
  '## Experience',
  ...jobs.flatMap((j) => ['', `### ${j.title}, ${j.company} (${j.dates})`, ...j.bullets.map((b) => `- ${b}`)]),
  '',
  '## Education',
  '',
  ...education.map((e) => `- ${e.degree}, ${e.school} (${e.dates})${e.url ? ` ${e.url}` : ''}`),
  '',
  '## Skills',
  '',
  ...skills.map((s) => `- ${s.label}: ${s.items.join(', ')}`),
  '',
].join('\n'))

const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Matt Margolin',
  url: ORIGIN,
  jobTitle: jobs[0].title,
  description: resume.tagline,
  sameAs: [contact.linkedin.url, contact.github.url],
  knowsAbout: skills.flatMap((s) => s.items),
}).replace(/</g, '\\u003c')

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
