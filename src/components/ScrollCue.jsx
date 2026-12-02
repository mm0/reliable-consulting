import { useEffect, useRef, useState } from 'react'

// "Scroll for more" hint under the carousel. Fades out once the visitor scrolls; click jumps to the next section.
export default function ScrollCue() {
  const ref = useRef(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const onScroll = () => setGone(window.scrollY > 120)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const next = () => {
    ref.current?.closest('section')?.nextElementSibling?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <button ref={ref} type="button" className={`scroll-cue${gone ? ' gone' : ''}`}
            onClick={next} aria-label="Scroll for more" tabIndex={gone ? -1 : 0}>
      <span>Scroll for more</span>
      <i className="fa fa-angle-down" aria-hidden="true"></i>
    </button>
  )
}
