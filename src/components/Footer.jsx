const links = [
  { href: 'https://www.linkedin.com/in/mattmarg', icon: 'fa-linkedin', label: 'LinkedIn' },
  { href: 'https://github.com/mm0', icon: 'fa-github', label: 'GitHub' },
  { href: 'mailto:matt.margolin@gmail.com', icon: 'fa-envelope-o', label: 'Email', external: false },
]

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="wrap">
        <div className="cr">&copy; {new Date().getFullYear()} Matt Margolin</div>
        <div className="social">
          {links.map((l) => (
            <a key={l.label} href={l.href} aria-label={l.label} title={l.label}
               {...(l.external === false ? {} : { target: '_blank', rel: 'noreferrer' })}>
              <i className={`fa ${l.icon}`} aria-hidden="true"></i>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
