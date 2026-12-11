import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import Carousel from './Carousel'
import ScrollCue from './ScrollCue'
import Services from './Services'
import TechStack from './TechStack'
import Upwork from './Upwork'
import GitHubRepos from './GitHubRepos'
import { portfolio } from '../data/portfolio'
import { caseStudies } from '../data/caseStudies'
import useReveal from '../useReveal'

const order = (slug) => portfolio.findIndex(p => p.slug === slug)

const previewItems = [
  { img: '/img/allstate.png', alt: 'Allstate Protection Plans', project: 'allstate-protection-plans', contain: true },
  { img: '/img/resp/cloudoptimizer-desktop.webp', alt: 'Cloud Comparison - www.cloudoptimizer.io', project: 'cloudoptimizer' },
  { img: '/img/tradesy.webp', alt: 'Online Marketplace - www.tradesy.com', project: 'tradesy' },
  { img: '/img/gatherandsave.webp', alt: 'MVP App - Gather and Save', project: 'gatherandsave' },
  { img: '/img/babeebook.webp', alt: 'iOS App - Babeebook', project: 'babeebook' },
  { img: '/img/vinport.webp', alt: 'e-Commerce Start-up - Vinport.com', project: 'vinport' },
  { img: '/img/wondermode.webp', alt: 'e-Commerce Start-up - Wondermode.com', project: 'wondermode' },
  { img: '/img/boothify.webp', alt: 'iOS App - Boothify.me', project: 'boothify' },
  { img: '/img/prolific.webp', alt: 'Digital Agency - Prolific Interactive', project: 'prolific' },
  { img: '/img/free-passport-photo-maker.webp', alt: 'Free Passport Photo Maker', project: 'free-passport-photo-maker', contain: true },
  { img: '/img/portfolio/pod-battery/live.webp', alt: 'macOS App - Pod Battery', project: 'pod-battery', contain: true },
].sort((a, b) => order(a.project) - order(b.project)) // same order as the portfolio page

// Figures come from the resume (Allstate Protection Plans role).
const stats = [
  { value: '12', label: 'engineers led, globally distributed' },
  { value: '500+', label: 'engineers supported with CI/CD and platform services' },
  { value: '40%', label: 'AWS spend cut, from $500K+ to $300K per month' },
  { value: '97%', label: 'faster full-environment build and deploy' },
  { value: '300+', label: 'services migrated from on-prem to AWS EKS' },
  { value: '400+', label: 'repositories migrated to GitHub SaaS with Terraform' },
  { value: '4h → 1h', label: 'disaster recovery, fully automated with Jenkins' },
  { value: '5+', label: 'MCP servers built for tickets, GitHub and Jenkins' },
]

const posts = caseStudies.filter((c) => c.post && !c.draft)

function Stat({ stat, index }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="stat reveal" style={{ transitionDelay: `${index * 80}ms` }}>
      <div className="stat-value grad">{stat.value}</div>
      <div className="stat-label">{stat.label}</div>
    </div>
  )
}

export default function Home() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  const slides = previewItems.map((item, i) => (
    <>
      <div className={`slide-media${item.contain ? ' contain' : ''}`}>
        <img src={item.img} alt={item.alt} loading="lazy" draggable="false" />
      </div>
      <div className="slide-caption">
        <span className="slide-count">{String(i + 1).padStart(2, '0')}<i> / {String(previewItems.length).padStart(2, '0')}</i></span>
        <strong>{item.alt}</strong>
        <Link to={`/projects/${item.project}`} className="btn">View project →</Link>
      </div>
    </>
  ))

  return (
    <div className="page">
      <section className="hero wrap">
        <h1>Reliable software,<br /><span className="grad">built to scale.</span></h1>
        <div className="hero-row">
          <p className="lead">
            I'm Matt, a software and DevOps engineer. I provide creative and efficient solutions to difficult problems.
          </p>
          <div className="hero-actions">
            <div className="btn-row">
              <Link to="/schedule" className="btn btn-primary">Book a consultation</Link>
              <Link to="/portfolio" className="btn">See all work</Link>
            </div>
            <span className="eyebrow">Los Angeles, CA · Available</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap section-head">
          <h2>Selected work</h2>
          <span className="kicker">Scroll or use arrow keys</span>
        </div>
        <Carousel items={slides} label="Selected projects" vertical />
        <ScrollCue />
      </section>
      <Services />
      <section className="section wrap">
        <div className="section-head">
          <h2>By the numbers</h2>
          <span className="kicker">Allstate Protection Plans</span>
        </div>
        <div className="stats">
          {stats.map((s, i) => <Stat key={s.label} stat={s} index={i} />)}
        </div>
      </section>
      <section className="section wrap">
        <div className="section-head">
          <h2>Writing</h2>
          <Link to="/results" className="kicker">All case studies</Link>
        </div>
        <div className="grid">
          {posts.map((p) => (
            <Link key={p.slug} to={`/results/${p.slug}`} className="card">
              <h3 className="card-title">{p.title}</h3>
              <p>{p.summary}</p>
              <span className="card-link">Read post →</span>
            </Link>
          ))}
        </div>
      </section>
      <TechStack />
      <Upwork />
      <GitHubRepos home />
    </div>
  )
}
