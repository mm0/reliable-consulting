import { useEffect } from 'react'
import Reveal from './Reveal'
import resume from '../data/resume.json'

// resume.json is synced from the resume-latex repo by its CI. Do not edit it here.
// This page shows the "full" variant: skip items limited to "compact", and prefer
// a bullet's full text over its compact override.
const VARIANT = 'full'
const wanted = (entry) => typeof entry === 'string' || !entry.in || entry.in.includes(VARIANT)
const textOf = (entry) => (typeof entry === 'string' ? entry : entry[VARIANT] || entry.text)

// "Allstate Protection Plans - Remote" -> company + location
const splitCompany = (value) => {
  const i = value.lastIndexOf(' - ')
  return i < 0 ? { company: value, location: '' } : { company: value.slice(0, i), location: value.slice(i + 3) }
}

const workExperience = resume.jobs.filter(wanted).map((job) => ({
  dates: job.dates,
  title: job.title,
  ...splitCompany(job.company),
  items: job.bullets.filter(wanted).map(textOf),
}))

// Skill groups from the resume plus site-only keywords, de-duplicated and sorted.
const skills = [
  ...new Map(
    [...resume.skills.flatMap((group) => group.items.filter(wanted).map(textOf)), ...(resume.site_keywords || [])]
      .map((skill) => [skill.toLowerCase(), skill])
  ).values(),
].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }))

const { contact } = resume

export default function Resume() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  const pdfs = [
    ['/MattMargolinResume.pdf', 'Compact'],
    ['/MattMargolinResume-ATS.pdf', 'Compact (ATS)'],
    ['/MattMargolinResume-Full.pdf', 'Full'],
    ['/MattMargolinResume-Full-ATS.pdf', 'Full (ATS)'],
  ]

  return (
    <div className="page wrap resume">
      <div className="resume-links" style={{ marginTop: 28 }}>
        {pdfs.map(([href, label]) => (
          <a key={href} className="btn" target="_blank" rel="noreferrer" href={href}>
            <i className="fa fa-file-pdf-o" aria-hidden="true"></i> {label}
          </a>
        ))}
      </div>
      <div className="resume-head">
        <div>
          <h1>Matt Margolin</h1>
          <p>Los Angeles, CA, USA</p>
        </div>
        <p>
          <a href={`mailto:${contact.email}`}>{contact.email}</a><br />
          <a href={contact.homepage.url}>{contact.homepage.url}</a>
        </p>
      </div>

      <section className="resume-section">
        <h2>Summary</h2>
        <p className="big-question">{resume.tagline}</p>
      </section>

      <section className="resume-section">
        <h2>Work experience</h2>
        {workExperience.map((job, i) => (
          <Reveal key={i} className="job">
            <div className="job-meta">
              <div>{job.dates}</div>
              <div>{job.location}</div>
            </div>
            <div>
              <div className="job-company">{job.company}</div>
              <div className="job-title">{job.title}</div>
              <ul>
                {job.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="resume-section">
        <h2>Professional skills</h2>
        <div className="chips">
          {skills.map((skill, i) => <span key={i} className="chip">{skill}</span>)}
        </div>
      </section>

      <section className="resume-section">
        <h2>Education</h2>
        <div className="job">
          <div className="job-meta">
            <div>August 2006 - May 2010</div>
            <div>New York, NY</div>
          </div>
          <div>
            <div className="job-company">New York University, College of Arts and Science</div>
            <div className="job-title">BA Economics and Computer Science</div>
            <div className="job-meta">Mathematics Minor</div>
          </div>
        </div>
      </section>
    </div>
  )
}
