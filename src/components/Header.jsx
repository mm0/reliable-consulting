import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Logo from './Logo'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/results', label: 'Case Studies' },
  { path: '/about', label: 'About' },
  { path: '/resume', label: 'Resume' },
  { path: '/links', label: 'Links' },
  { path: '/schedule', label: 'Schedule' },
]

// Light by day (7am-7pm local time), dark by night. Same rule as the inline script in index.html.
const timeTheme = () => {
  const h = new Date().getHours()
  return h >= 7 && h < 19 ? 'light' : 'dark'
}

const savedTheme = () => {
  try {
    const t = localStorage.getItem('theme')
    return t === 'light' || t === 'dark' ? t : null
  } catch (e) { return null }
}

export default function Header() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  // Rendered on the server at build time, so start from a fixed value and sync with the page's
  // real theme (set before first paint by the inline script in index.html) once mounted.
  const [theme, setTheme] = useState('dark')
  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') || timeTheme())
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try { localStorage.setItem('theme', next) } catch (e) {}
  }

  useEffect(() => setOpen(false), [location])

  // With no saved choice, follow the clock: re-check every few minutes so a long-open tab flips at 7am/7pm.
  useEffect(() => {
    const id = setInterval(() => {
      if (savedTheme()) return
      const next = timeTheme()
      document.documentElement.setAttribute('data-theme', next)
      setTheme(next)
    }, 5 * 60 * 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="site-header" role="banner">
      <div className="wrap">
        <Link className="brand" to="/">
          <Logo />
          <span>reliable<span className="brand-dim">.consulting</span></span>
        </Link>
        <button className="theme-toggle" type="button" onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          <i className={`fa ${theme === 'dark' ? 'fa-sun-o' : 'fa-moon-o'}`} aria-hidden="true"></i>
        </button>
        <button className="nav-toggle" type="button" aria-expanded={open}
                onClick={() => setOpen(!open)}>
          <span className="sr-only">Toggle navigation</span>
          <i className="fa fa-bars" aria-hidden="true"></i>
        </button>
        <nav aria-label="Main">
          <ul className={`nav${open ? ' open' : ''}`}>
            {navItems.map((item, i) => (
              <li key={item.path} style={{ '--i': i }}>
                <NavLink to={item.path} end={item.path === '/'}
                         className={({ isActive }) => (isActive ? 'active' : undefined)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
