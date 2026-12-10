import { useEffect, useState } from 'react'
import Reveal from './Reveal'
import resume from '../data/resume.json'

// On phones each role shows its first few bullets with a "See more" toggle; wider screens show all of them.
// The hiding is CSS-only (.job-bullets:not(.open)), so desktop and the prerendered HTML are unaffected.
const PREVIEW_BULLETS = 3

function JobBullets({ items }) {
  const [open, setOpen] = useState(false)
  const extra = items.length - PREVIEW_BULLETS
  return (
    <>
      <ul className={`job-bullets${open ? ' open' : ''}`}>
        {items.map((item, j) => <li key={j}>{item}</li>)}
      </ul>
      {extra > 0 && (
        <button type="button" className="see-more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'See less' : `See more (${extra})`}
        </button>
      )}
    </>
  )
}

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

// Skills by category, using the resume's own groups in their own order. A skill listed in two groups
// only appears in the first. Site-only keywords not already covered go in a final "More" group, sorted.
const seen = new Set()
const skillGroups = resume.skills
  .map((group) => ({
    label: group.label,
    items: group.items.filter(wanted).map(textOf).filter((skill) => {
      const key = skill.toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    }),
  }))
  .filter((group) => group.items.length > 0)

const moreSkills = (resume.site_keywords || [])
  .filter((skill) => !seen.has(skill.toLowerCase()))
  .sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }))
if (moreSkills.length > 0) skillGroups.push({ label: 'More', items: moreSkills })

const { contact } = resume

// An entry's "site" block overrides its resume text on this page (full school name, months, minor).
const education = (resume.education || []).filter(wanted).map((e) => ({ ...e, ...e.site }))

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
              <JobBullets items={job.items} />
            </div>
          </Reveal>
        ))}
      </section>

      <section className="resume-section">
        <h2>Professional skills</h2>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div key={group.label} className="skill-group">
              <h3 className="skill-label">{group.label}</h3>
              <div className="chips">
                {group.items.map((skill) => <span key={skill} className="chip">{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section">
        <h2>Education</h2>
        {education.map((e) => (
          <div key={e.degree} className="job">
            <div className="job-meta">
              <div>{e.dates}</div>
              {e.location && <div>{e.location}</div>}
            </div>
            <div>
              <div className="job-company">{e.school}</div>
              <div className="job-title">{e.degree}</div>
              {e.note && <div className="job-meta">{e.note}</div>}
              {e.url && <a href={e.url} target="_blank" rel="noreferrer">Verify credential</a>}
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
