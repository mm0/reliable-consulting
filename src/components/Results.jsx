import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { caseStudies, context } from '../data/caseStudies'
import useReveal from '../useReveal'

function StudyCard({ study, index }) {
  const ref = useReveal()
  return (
    <Link ref={ref} to={`/results/${study.slug}`} className="card reveal"
          style={{ transitionDelay: `${(index % 3) * 70}ms` }}>
      {study.draft || study.post
        ? <span className="soon-tag">{study.draft ? 'Coming soon' : 'Post'}</span>
        : <div className="stat-value grad">{study.metric}</div>}
      <h3 className="card-title">{study.title}</h3>
      <p>{study.draft ? study.teaser : study.post ? study.summary : study.metricLabel}</p>
      <span className="card-link">{study.draft ? 'Preview' : study.post ? 'Read post' : 'Read case study'} →</span>
    </Link>
  )
}

export default function Results() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  // Finished case studies first, then posts still in progress.
  const ordered = [...caseStudies.filter(c => !c.draft), ...caseStudies.filter(c => c.draft)]

  return (
    <div className="page wrap">
      <h1 className="page-title">Case studies</h1>
      <p className="page-sub">Results from {context}.</p>
      <div className="grid">
        {ordered.map((s, i) => <StudyCard key={s.slug} study={s} index={i} />)}
      </div>
    </div>
  )
}
