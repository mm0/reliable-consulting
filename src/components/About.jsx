import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import resume from '../data/resume.json'
import Reveal from './Reveal'

const services = [
  { icon: 'icomoon-icon-lab', title: 'AI-assisted engineering', text: 'Build AI-assisted engineering workflows: agentic tooling, MCP servers that connect your tickets, code and CI, and shared skills that put every developer on the same footing.' },
  { icon: 'icomoon-icon-bolt', title: 'AI cost control', text: 'Keep AI spend under control with token optimization and usage analytics, so you can measure adoption and cost instead of guessing.' },
  { icon: 'icomoon-icon-bug', title: 'Bugs and testing', text: 'Detect, diagnose and mitigate dangerous bugs. Implement automated testing with fast feedback loops.' },
  { icon: 'icomoon-icon-shield2', title: 'Security', text: 'Secure your infrastructure, codebase and company. Sleep well at night knowing everything is running securely.' },
  { icon: 'icomoon-icon-layers', title: 'High availability', text: 'Architect the various layers of your stack for high availability, performance, and provide monitoring, alerting and rapid response.' },
  { icon: 'icomoon-icon-clouds', title: 'Infrastructure as Code', text: 'Configure and maintain your cloud infrastructure using Infrastructure as Code principles.' },
  { icon: 'icomoon-icon-cloud-lightning', title: 'Low-latency cloud', text: 'Enhance and supercharge your cloud(s) with low latency solutions capable of working alongside your local environment.' },
  { icon: 'icomoon-icon-global', title: 'Global scale', text: 'Provide scalable global solutions utilizing sharding, replication, content delivery networks and traffic management.' },
  { icon: 'icomoon-icon-beaker', title: 'Experimentation', text: "Experiment with new or up-and-coming technologies and configurations when the standard just isn't cutting it." },
  { icon: 'icomoon-icon-gears', title: 'Troubleshooting', text: 'Troubleshoot, fix and future-proof just about anything within your stack.' },
  { icon: 'icomoon-icon-genius', title: 'Hard problems', text: 'Provide excellent solutions to difficult problems and minimize dependency on expensive third-party services.' },
  { icon: 'icomoon-icon-presentation', title: 'Ready for growth', text: 'Prepare your company for high growth through scalability, redundancy and efficient software architecture.' },
  { icon: 'icomoon-icon-wallet', title: 'Savings with open source', text: 'Save massive amounts of money by implementing Open-Source solutions and by leveraging my expertise in continuous integration and delivery.' },
  { icon: 'icomoon-icon-scissors', title: 'Cutting costs', text: 'Cut costs by reducing redundancy, increasing developer efficiency, implementing automation and avoiding common pitfalls.' },
  { icon: 'icomoon-icon-users', title: 'Mentorship', text: 'Provide mentorship and support for your teams and cultivate a culture of effective collaboration and teamwork.' },
]

const hobbies = ['Music production', 'Programming', 'Soccer', 'Yoga', 'Hiking', 'Fitness', 'Traveling', 'Reading', 'Podcasts', 'Investing', 'Friends and family']

// Timeline rows come from resume.json (synced from the resume-latex repo, so don't edit it here).
const wanted = (entry) => typeof entry === 'string' || !entry.in || entry.in.includes('full')
const TIMELINE_ROLES = 6
const timeline = resume.jobs.filter(wanted).slice(0, TIMELINE_ROLES).map((job) => ({
  dates: job.dates,
  company: job.company.split(' - ')[0],
  title: job.title,
}))

export default function About() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <div className="page wrap">
      <h1 className="page-title">About me</h1>
      <p className="about-lead">{resume.tagline}</p>
      <div className="chips about-facts">
        <span className="chip">Los Angeles, CA</span>
        <span className="chip">NYU, Computer Science and Economics</span>
      </div>

      <div className="about-grid">
        <div className="prose">
          <p className="prose-lead">
            I am a Staff-level Tech Lead with 15+ years of experience architecting CI/CD platforms, cloud infrastructure, and developer tooling. My passion lies in enabling organizations to scale reliably through platform engineering, strategic architectural decisions, and building high-performing engineering teams.
          </p>
          <p>
            Since graduating from New York University with a degree in Computer Science and Economics, I have worked across the full spectrum of software engineering, from early-stage startups to enterprise organizations. Today I lead a globally distributed team of 12 DevOps engineers at Allstate Protection Plans, providing CI/CD, infrastructure, and platform services to 500+ engineers.
          </p>
          <p>
            The results are measurable: cutting AWS spend from $500K+ to $300K per month, migrating 300+ services from on-premises to AWS EKS with Terraform, moving 400+ repositories from GitHub Enterprise to GitHub SaaS, cutting full-environment build and deploy time by 97%, and reducing Jenkins disaster recovery from 4 hours to 1 hour.
          </p>
          <p>
            Lately I have been applying AI where it earns its keep in engineering workflows. I built a tool on the Copilot SDK that configures developer workstations with shared skills and agents, developed 5+ MCP servers connecting ticket tracking, GitHub, and Jenkins, and added token optimization and usage analytics so AI cost stays controlled and adoption is measurable.
          </p>
          <p>
            I believe in using open-source and proprietary tools strategically, setting standards for pipelines and infrastructure as code, and mentoring engineers into technical leaders. I focus on the problems that unlock organizational growth: reliability, speed, security, and cost.
          </p>
        </div>

        <aside className="timeline-wrap" aria-label="Career timeline">
          <h2 className="cs-h">Career at a glance</h2>
          <div className="timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.company + t.dates + i} className="tl-item" delay={i * 50}>
                <div className="tl-dates">{t.dates}</div>
                <div className="tl-company">{t.company}</div>
                <div className="tl-title">{t.title}</div>
              </Reveal>
            ))}
          </div>
          <Link to="/resume" className="tl-more">Full history on the resume page →</Link>
        </aside>
      </div>

      <section className="about-services">
        <h2 className="about-h">What can I do for you?</h2>
        <p className="about-sub">
          Are you searching for a talented software engineer with experience in cloud infrastructure, application security, DevOps and software development?
        </p>
        <div className="grid about-cards">
          {services.map((s, i) => (
            <Reveal key={s.title} className="card about-card" delay={(i % 3) * 60}>
              <div className="about-card-head">
                <div className="service-icon"><span className={s.icon}></span></div>
                <h3>{s.title}</h3>
              </div>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-outside">
        <h2 className="cs-h">Outside work</h2>
        <div className="chips">
          {hobbies.map(h => <span key={h} className="chip">{h}</span>)}
        </div>
      </section>

      <div className="cs-cta">
        <div>
          <strong>Want to work together?</strong>
          <p>Book a call and we'll talk about your platform, pipelines and cloud bill.</p>
        </div>
        <Link to="/schedule" className="btn btn-primary">Book a consultation</Link>
      </div>
    </div>
  )
}
