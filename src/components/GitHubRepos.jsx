import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../useReveal'

import { repos } from '../data/githubRepos'

// Repo cards. Details come from /github-repos.json, a snapshot written at build time, so visitors
// never hit GitHub's unauthenticated rate limit (403s). In dev there is no snapshot, so it falls
// back to the live API. If both fail, the cards show the static text.
let snapshot // shared by all cards: one request, not one per card
const loadSnapshot = () => {
  if (!snapshot) {
    snapshot = fetch('/github-repos.json')
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null)
  }
  return snapshot
}

const langColors = {
  Swift: '#f05138', Go: '#00add8', JavaScript: '#f1e05a', PHP: '#4f5d95',
  Python: '#3572a5', Shell: '#89e051', HCL: '#844fba', Ruby: '#701516',
}

const ago = (iso) => {
  const days = Math.floor((Date.now() - new Date(iso)) / 86400000)
  if (days < 1) return 'today'
  if (days < 31) return `${days}d ago`
  if (days < 365) return `${Math.floor(days / 30)}mo ago`
  return `${Math.floor(days / 365)}y ago`
}

function RepoCard({ item, index }) {
  const ref = useReveal()
  const [data, setData] = useState(null)

  useEffect(() => {
    let cancelled = false
    loadSnapshot().then(snap => {
      if (cancelled) return
      if (snap && snap[item.repo]) { setData(snap[item.repo]); return }
      if (snap) return // snapshot exists but lacks this repo: keep the static text
      // No snapshot (dev server): ask GitHub directly.
      fetch(`https://api.github.com/repos/${item.repo}`)
        .then(r => (r.ok ? r.json() : null))
        .then(d => {
          if (cancelled || !d) return
          setData({ description: d.description, language: d.language, stargazers_count: d.stargazers_count, pushed_at: d.pushed_at })
        })
        .catch(() => {})
    })
    return () => { cancelled = true }
  }, [item.repo])

  const name = item.repo.split('/')[1]
  const owner = item.repo.split('/')[0]
  return (
    <a ref={ref} className="card reveal repo" href={`https://github.com/${item.repo}`}
       target="_blank" rel="noreferrer" style={{ transitionDelay: `${index * 70}ms` }}>
      <div className="repo-head">
        <i className="fa fa-github" aria-hidden="true"></i>
        <span className="repo-name">{name}</span>
      </div>
      <div className="repo-owner">{owner}</div>
      <p>{(data && data.description) || item.desc}</p>
      <div className="repo-meta">
        {data && data.language && (
          <span><i className="lang-dot" style={{ background: langColors[data.language] || 'var(--muted)' }}></i>{data.language}</span>
        )}
        {data && data.stargazers_count > 0 && (
          <span><i className="fa fa-star-o" aria-hidden="true"></i> {data.stargazers_count}</span>
        )}
        {data && data.pushed_at && <span>updated {ago(data.pushed_at)}</span>}
      </div>
    </a>
  )
}

// `home` renders the compact home-page version: section heading style plus a link to the full Links page.
export default function GitHubRepos({ home = false }) {
  const cards = (
    <div className="grid">
      {repos.map((r, i) => <RepoCard key={r.repo} item={r} index={i} />)}
    </div>
  )
  if (home) {
    return (
      <section className="section wrap">
        <div className="section-head">
          <h2>On GitHub</h2>
          <Link to="/links" className="kicker">All links and contributions →</Link>
        </div>
        {cards}
      </section>
    )
  }
  return (
    <section className="repos">
      <h2 className="li-heading">Open source on GitHub</h2>
      {cards}
    </section>
  )
}
