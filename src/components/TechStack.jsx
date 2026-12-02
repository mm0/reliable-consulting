import { Link } from 'react-router-dom'
import resume from '../data/resume.json'
import useReveal from '../useReveal'

// Built from resume.json (synced from the resume-latex repo, so don't edit it here).
// Shows the compact variant's items, capped per group.
const VARIANT = 'compact'
const wanted = (entry) => typeof entry === 'string' || !entry.in || entry.in.includes(VARIANT)
const textOf = (entry) => (typeof entry === 'string' ? entry : entry.text)
const PER_GROUP = 8

const groups = resume.skills
  .map((g) => ({ label: g.label, items: g.items.filter(wanted).map(textOf).slice(0, PER_GROUP) }))
  .filter((g) => g.items.length > 0)

function Group({ group, index }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="tech-group reveal" style={{ transitionDelay: `${(index % 3) * 70}ms` }}>
      <div className="tech-label">{group.label}</div>
      <div className="chips">
        {group.items.map((item) => <span key={item} className="chip">{item}</span>)}
      </div>
    </div>
  )
}

export default function TechStack() {
  return (
    <section className="section wrap">
      <div className="section-head">
        <h2>Tools I work with</h2>
        <Link to="/resume" className="kicker">Full list on the resume page →</Link>
      </div>
      <div className="tech-grid">
        {groups.map((g, i) => <Group key={g.label} group={g} index={i} />)}
      </div>
    </section>
  )
}
