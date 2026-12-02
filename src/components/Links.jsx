import { useEffect } from 'react'
import GitHubRepos from './GitHubRepos'
import Contributions from './Contributions'

const links = [
  { icon: 'fa-linkedin', name: 'LinkedIn', handle: 'in/mattmarg', href: 'https://www.linkedin.com/in/mattmarg',
    desc: 'Career history, recommendations, and the best place to message me about roles.' },
  { icon: 'fa-github', name: 'GitHub', handle: '@mm0', href: 'https://github.com/mm0',
    desc: 'Open-source projects: Ansible roles, backup tooling, dev environments, and experiments.' },
  { icon: 'fa-briefcase', name: 'Upwork', handle: 'Freelance profile', href: 'https://www.upwork.com/freelancers/~017ab379cdc6f380e6?viewMode=1',
    desc: 'Independent client work with verified reviews: DevOps, CI/CD, cloud infrastructure and automation.' },
  { icon: 'fa-file-pdf-o', name: 'Resume (PDF)', handle: 'Compact & full', href: '/MattMargolinResume.pdf',
    desc: 'Printable resume, also available in full and ATS-friendly versions on the resume page.' },
  { icon: 'fa-calendar', name: 'Book a call', handle: 'calendly.com/matt-margolin', href: 'https://calendly.com/matt-margolin/consultation',
    desc: 'Schedule a consultation to talk through platform, CI/CD, cloud, or AI tooling work.' },
  { icon: 'fa-envelope-o', name: 'Email', handle: 'matt.margolin@gmail.com', href: 'mailto:matt.margolin@gmail.com', internal: true,
    desc: 'The simplest way to reach me directly.' },
]

export default function Links() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <div className="page wrap">
      <h1 className="page-title">Links</h1>
      <p className="page-sub">Where to find me, and what lives at each place.</p>
      <div className="grid">
        {links.map((l) => (
          <a key={l.name} className="card" href={l.href}
             {...(l.internal || l.href.startsWith('/') ? {} : { target: '_blank', rel: 'noreferrer' })}>
            <div className="link-head">
              <span className="link-icon"><i className={`fa ${l.icon}`} aria-hidden="true"></i></span>
              <div>
                <div className="link-name">{l.name}</div>
                <div className="link-handle">{l.handle}</div>
              </div>
            </div>
            <p>{l.desc}</p>
            <span className="card-link">Open →</span>
          </a>
        ))}
      </div>
      <GitHubRepos />
      <Contributions />
    </div>
  )
}
