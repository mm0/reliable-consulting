import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { portfolio, categories } from '../data/portfolio'
import useReveal from '../useReveal'

function ProjectCard({ project, index }) {
  const ref = useReveal()
  return (
    <Link ref={ref} to={`/projects/${project.slug}`} className="card reveal"
          style={{ transitionDelay: `${(index % 3) * 70}ms` }}>
      <div className="card-logo">
        {project.logo
          ? <img src={project.logo} alt={project.alt} loading="lazy" />
          : <span>{project.logoText}</span>}
      </div>
      <div className="card-role">{project.title}</div>
      <p>{project.desc}</p>
      <span className="card-link">View project →</span>
    </Link>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  const shown = filter === 'All' ? portfolio : portfolio.filter(p => p.tags.includes(filter))

  return (
    <div className="page wrap">
      <h1 className="page-title">Portfolio</h1>
      <p className="page-sub">Platforms, products and tools I've built across startups and enterprise teams.</p>
      <div className="filters" role="group" aria-label="Filter projects">
        {['All', ...categories].map(c => (
          <button key={c} type="button" className={`filter${filter === c ? ' active' : ''}`}
                  aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p, i) => <ProjectCard key={`${filter}-${p.slug}`} project={p} index={i} />)}
      </div>
    </div>
  )
}
