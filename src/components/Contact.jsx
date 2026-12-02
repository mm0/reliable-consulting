import { useEffect } from 'react'

export default function Contact() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
    // Load Calendly widget script
    const script = document.createElement('script')
    script.src = 'https://calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)
    return () => {
      try { document.body.removeChild(script) } catch (e) {}
    }
  }, [])

  return (
    <div className="page wrap">
      <h1 className="page-title">Schedule</h1>
      <p className="page-sub">Book a consultation, or send an email if you'd rather write first.</p>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Say hello</h3>
          <p>Feel free to reach out via email or schedule a consultation.</p>
          <a href="mailto:matt.margolin@gmail.com" className="btn btn-primary">
            <i className="fa fa-envelope-o" aria-hidden="true"></i>
            Send email
          </a>
        </div>
        <div className="calendly-wrap">
          <div className="calendly-inline-widget" data-url="https://calendly.com/matt-margolin/consultation"
               style={{ minWidth: '320px', height: '660px' }}></div>
        </div>
      </div>
    </div>
  )
}
