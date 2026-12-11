import { Link, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { caseStudies, context } from '../data/caseStudies'
import NotFound from './NotFound'
import MetadataFlow from './MetadataFlow'
import { Rounds, Delegation } from './InterviewDiagrams'
import { Simmer, Pdca, SignFlow } from './StrategyDiagrams'
import { NoYes, Calendar, Energy } from './InterviewMemes'

const DIAGRAMS = { rounds: Rounds, delegation: Delegation, simmer: Simmer, pdca: Pdca, noYes: NoYes, calendar: Calendar, energy: Energy }

export default function CaseStudy() {
  const { slug } = useParams()
  const study = caseStudies.find(c => c.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  if (!study) return <NotFound />

  const others = caseStudies.filter(c => c.slug !== slug)

  if (study.draft) {
    return (
      <div className="page wrap">
        <Link className="back" to="/results">← All case studies</Link>
        <div className="cs-context">Post</div>
        <h1 className="page-title" style={{ marginTop: 4 }}>{study.title}</h1>
        <span className="soon-tag">Coming soon</span>
        <p className="cs-summary">This post is in progress. Check back soon.</p>
        <div className="cs-cta">
          <div>
            <strong>Want to talk about this now?</strong>
            <p>Book a call and we'll talk it through.</p>
          </div>
          <Link to="/schedule" className="btn btn-primary">Book a consultation</Link>
        </div>
      </div>
    )
  }

  if (study.post) {
    return (
      <div className="page wrap">
        <Link className="back" to="/results">← All case studies</Link>
        <div className="cs-context">Post</div>
        <h1 className="page-title" style={{ marginTop: 4 }}>{study.title}</h1>
        <article className="post">
          {study.post.map((b, i) => {
            if (b.h) return <h2 key={i}>{b.h}</h2>
            if (b.diagram) {
              const Diagram = DIAGRAMS[b.diagram] || MetadataFlow
              return <Diagram key={i} />
            }
            if (b.code) {
              return (
                <div key={i}>
                  {b.file && <div className="post-file">{b.file}</div>}
                  <pre><code>{b.code}</code></pre>
                </div>
              )
            }
            if (b.list) {
              return (
                <ul key={i}>
                  {b.list.map(([lead, text, example, link]) => (
                    <li key={lead}>
                      <strong>{lead}</strong> {text}
                      {link && <> <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a></>}
                      {example && <ul><li>{example}</li></ul>}
                      <SignFlow lead={lead} />
                    </li>
                  ))}
                </ul>
              )
            }
            return (
              <p key={i}>
                {b.p}
                {b.link && <> <a href={b.link.href} target="_blank" rel="noreferrer">{b.link.label}</a></>}
              </p>
            )
          })}
        </article>
      </div>
    )
  }

  return (
    <div className="page wrap">
      <Link className="back" to="/results">← All case studies</Link>
      <div className="cs-context">{context}</div>
      <h1 className="page-title" style={{ marginTop: 4 }}>{study.title}</h1>

      <div className="cs-metric">
        <div className="cs-metric-value grad">{study.metric}</div>
        <div className="cs-metric-label">{study.metricLabel}</div>
      </div>

      <p className="cs-summary">{study.summary}</p>

      <div className="cs-grid">
        <section>
          <h2 className="cs-h">What I did</h2>
          <ul className="cs-list">
            {study.did.map(d => <li key={d}>{d}</li>)}
          </ul>
        </section>
        <section>
          <h2 className="cs-h">Tools</h2>
          <div className="chips">
            {study.tools.map(t => <span key={t} className="chip">{t}</span>)}
          </div>
        </section>
      </div>

      <div className="cs-cta">
        <div>
          <strong>Want results like this?</strong>
          <p>Book a call and we'll talk about your platform, pipelines and cloud bill.</p>
        </div>
        <Link to="/schedule" className="btn btn-primary">Book a consultation</Link>
      </div>

      <h2 className="cs-h" style={{ marginTop: 56 }}>More results</h2>
      <div className="grid">
        {others.map(o => (
          <Link key={o.slug} to={`/results/${o.slug}`} className="card">
            {o.draft || o.post
              ? <span className="soon-tag">{o.draft ? 'Coming soon' : 'Post'}</span>
              : <div className="stat-value grad">{o.metric}</div>}
            <h3 className="card-title">{o.title}</h3>
            <p>{o.draft ? o.teaser : o.post ? o.summary : o.metricLabel}</p>
            <span className="card-link">{o.draft ? 'Preview' : o.post ? 'Read post' : 'Read case study'} →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
