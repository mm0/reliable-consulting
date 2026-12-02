import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../useReveal'

// Live repo cards from GitHub's public API. Falls back to the static text if the request fails
// (offline, or the unauthenticated rate limit).
const repos = [
  { repo: 'mm0/pod-battery', desc: 'Free, open-source macOS app that tracks AirPods battery health, drain rate, and charge cycles over time.' },
  { repo: 'cherryservers/terraform-provider-cherryservers', desc: 'Terraform provider for Cherry Servers.' },
  { repo: 'mm0/free-passport-photo-maker', desc: 'Free browser-based passport photo cropper and print sheet maker.' },
]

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
    // Cache for an hour per tab so page changes don't re-hit GitHub's unauthenticated rate limit.
    const key = `gh:${item.repo}`
    try {
      const hit = JSON.parse(sessionStorage.getItem(key))
      if (hit && Date.now() - hit.t < 3600 * 1000) { setData(hit.d); return }
    } catch (e) {}
    fetch(`https://api.github.com/repos/${item.repo}`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (cancelled || !d) return
        const slim = { description: d.description, language: d.language, stargazers_count: d.stargazers_count, pushed_at: d.pushed_at }
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: slim })) } catch (e) {}
        setData(slim)
      })
      .catch(() => {})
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
