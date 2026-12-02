import { useEffect, useState } from 'react'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <a id="scroll-to-top" className={visible ? '' : 'hide'} role="button" aria-label="Scroll to top"
       onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
       style={{ cursor: 'pointer' }}>
      <i className="fa fa-angle-up" aria-hidden="true"></i>
    </a>
  )
}
