import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { projectData } from './data/projects'
import { caseStudies } from './data/caseStudies'
export { repos as githubRepos } from './data/githubRepos'

// Used at build time by scripts/prerender.mjs: renders each route to static HTML.

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  )
}

const SITE = 'Matt Margolin'
const DEFAULT_DESC = 'Tech Lead with 15+ years building CI/CD platforms, cloud infrastructure and AI-assisted engineering tooling.'

const pages = {
  '/': { title: 'Matt Margolin - Software, Cloud, DevOps Engineer', description: DEFAULT_DESC },
  '/portfolio': { title: `Portfolio | ${SITE}`, description: 'Platforms, products and tools built across startups and enterprise teams.' },
  '/results': { title: `Case studies | ${SITE}`, description: 'Results from platform engineering work: AWS cost, EKS migration, build and deploy speed, and disaster recovery.' },
  '/about': { title: `About | ${SITE}`, description: DEFAULT_DESC },
  '/resume': { title: `Resume | ${SITE}`, description: 'Work experience, skills and education.' },
  '/links': { title: `Links | ${SITE}`, description: 'GitHub, LinkedIn, Upwork, open-source work and contributions.' },
  '/schedule': { title: `Schedule a consultation | ${SITE}`, description: 'Book a call to talk about platform engineering, CI/CD, cloud or AI tooling.' },
}

const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
const clip = (s, n = 155) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s)

for (const [slug, p] of Object.entries(projectData)) {
  pages[`/projects/${slug}`] = { title: `${p.title} | ${SITE}`, description: clip(plain(p.description || '') || `${p.role}. ${p.technologies}`) }
}
for (const c of caseStudies) {
  pages[`/results/${c.slug}`] = { title: `${c.title} | ${SITE}`, description: clip(c.draft ? c.teaser : c.summary), noindex: !!c.draft }
}

export const routes = Object.keys(pages)
export const meta = (url) => pages[url] || { title: `Page not found | ${SITE}`, description: DEFAULT_DESC, noindex: true }
