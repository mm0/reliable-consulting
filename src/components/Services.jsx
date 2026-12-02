import { Link } from 'react-router-dom'
import useReveal from '../useReveal'

// Results are stated in general terms; the specific figures live in By the numbers and the case studies.
const services = [
  {
    icon: 'icomoon-icon-gears',
    title: 'CI/CD and platform engineering',
    desc: 'Pipelines, release management and developer tooling that let teams ship faster and fail safer.',
    result: 'Faster, safer releases',
  },
  {
    icon: 'icomoon-icon-clouds',
    title: 'Cloud infrastructure and cost',
    desc: 'Terraform and Kubernetes on AWS, plus cost reporting and tuning that shows where the money goes.',
    result: 'Lower, more predictable cloud costs',
  },
  {
    icon: 'icomoon-icon-shield2',
    title: 'Reliability and disaster recovery',
    desc: 'Automated recovery, monitoring and incident response so one bad day stays one bad day.',
    result: 'Faster recovery when things break',
  },
  {
    icon: 'icomoon-icon-lab',
    title: 'AI tooling for engineering teams',
    desc: 'MCP servers, agentic workflows and usage analytics, so AI helps developers and the bill stays visible.',
    result: 'AI that helps, with costs you can see',
  },
]

function ServiceCard({ item, index }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="card service-card reveal" style={{ transitionDelay: `${(index % 4) * 70}ms` }}>
      <div className="service-icon"><span className={item.icon}></span></div>
      <h3>{item.title}</h3>
      <p>{item.desc}</p>
      <div className="service-result">{item.result}</div>
    </div>
  )
}

export default function Services() {
  return (
    <section className="section wrap">
      <div className="section-head">
        <h2>What I do</h2>
        <Link to="/schedule" className="kicker">Book a consultation →</Link>
      </div>
      <div className="grid services-grid">
        {services.map((s, i) => <ServiceCard key={s.title} item={s} index={i} />)}
      </div>
    </section>
  )
}
