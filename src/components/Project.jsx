import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { projectData } from '../data/projects'
import { portfolio, nameOf } from '../data/portfolio'
import Carousel from './Carousel'

export default function Project() {
  const { project: slug } = useParams()
  const [lightboxOpen, setLightboxOpen] = useState(null)
  const data = projectData[slug]

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  useEffect(() => {
    if (lightboxOpen === null) return
    const onKey = (e) => { if (e.key === 'Escape') setLightboxOpen(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen])

  if (!data) {
    return (
      <div className="page wrap">
        <h1 className="page-title">404</h1>
        <p className="page-sub">Project not found.</p>
        <Link className="btn" to="/portfolio">Back to portfolio</Link>
      </div>
    )
  }

  const images = data.lightbox_images || []
  const idx = portfolio.findIndex(p => p.slug === slug)
  const prev = idx > 0 ? portfolio[idx - 1] : null
  const next = idx >= 0 && idx < portfolio.length - 1 ? portfolio[idx + 1] : null

  return (
    <div className="page wrap">
      <Link className="back" to="/portfolio">← Back to portfolio</Link>
      <h1 className="page-title" style={{ marginTop: 8, fontSize: 'clamp(28px, 4vw, 44px)' }}>{data.title}</h1>
      <div className="project-body" style={images.length ? undefined : { gridTemplateColumns: '1fr' }}>
        {images.length > 0 && (
          <Carousel
            label={`${data.title} images`}
            autoPlay={false}
            items={images.map((img, i) => (
              <div key={i} onClick={() => setLightboxOpen(i)}>
                <img src={img.src} alt={img.caption} />
              </div>
            ))}
          />
        )}
        <div>
          <dl className="facts">
            <dt>Role</dt>
            <dd>{data.role}</dd>
            <dt>Technologies</dt>
            <dd>{data.technologies}</dd>
            <dt>Links</dt>
            <dd>
              {data.urls.map((url, i) => (
                <div key={i}><a target="_blank" rel="noreferrer" href={url.href}>{url.label}</a></div>
              ))}
            </dd>
          </dl>
          <div className="project-desc" dangerouslySetInnerHTML={{ __html: data.description }} />
        </div>
      </div>

      {(prev || next) && (
        <nav className="project-nav" aria-label="More projects">
          {prev ? (
            <Link to={`/projects/${prev.slug}`} className="pn-link">
              <span className="pn-dir">← Previous</span>
              <span className="pn-name">{nameOf(prev)}</span>
            </Link>
          ) : <span />}
          {next && (
            <Link to={`/projects/${next.slug}`} className="pn-link pn-next">
              <span className="pn-dir">Next →</span>
              <span className="pn-name">{nameOf(next)}</span>
            </Link>
          )}
        </nav>
      )}

      {lightboxOpen !== null && (
        <div className="lightbox" onClick={() => setLightboxOpen(null)} role="dialog" aria-modal="true">
          <img src={images[lightboxOpen].src} alt={images[lightboxOpen].caption} />
          <div>{images[lightboxOpen].caption}</div>
        </div>
      )}
    </div>
  )
}
