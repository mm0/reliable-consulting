import { useState, useEffect, useCallback, useRef } from 'react'

// Scroll-snap carousel: native swipe/trackpad, centered slide with peeking
// neighbours, keyboard + dots, autoplay that pauses on hover/focus.
// `vertical` slides up/down instead of sideways.
export default function Carousel({ items, autoPlay = true, interval = 5500, label = 'Carousel', vertical = false }) {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback((i) => {
    const track = trackRef.current
    const slide = track?.children[(i + items.length) % items.length]
    if (!slide) return
    if (vertical) {
      track.scrollTo({ top: slide.offsetTop - (track.clientHeight - slide.clientHeight) / 2, behavior: 'smooth' })
    } else {
      track.scrollTo({ left: slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2, behavior: 'smooth' })
    }
  }, [items.length, vertical])

  // Track the slide closest to the track's centre.
  const onScroll = () => {
    const track = trackRef.current
    const mid = vertical ? track.scrollTop + track.clientHeight / 2 : track.scrollLeft + track.clientWidth / 2
    let best = 0
    let bestDist = Infinity
    Array.from(track.children).forEach((el, i) => {
      const c = vertical ? el.offsetTop + el.clientHeight / 2 : el.offsetLeft + el.clientWidth / 2
      const d = Math.abs(c - mid)
      if (d < bestDist) { best = i; bestDist = d }
    })
    setActive(best)
  }

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!autoPlay || paused || reduce || items.length < 2) return
    const timer = setInterval(() => goTo(active + 1), interval)
    return () => clearInterval(timer)
  }, [autoPlay, paused, interval, active, goTo, items.length])

  const [prevKey, nextKey] = vertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight']
  const onKeyDown = (e) => {
    if (e.key === nextKey) { e.preventDefault(); goTo(active + 1) }
    if (e.key === prevKey) { e.preventDefault(); goTo(active - 1) }
  }

  return (
    <div className={`carousel${vertical ? ' vertical' : ''}`} role="region" aria-roledescription="carousel" aria-label={label}
         onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
         onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
         onTouchStart={() => setPaused(true)}>
      <div className="carousel-track" ref={trackRef} onScroll={onScroll} onKeyDown={onKeyDown} tabIndex={0}>
        {items.map((item, i) => (
          <div key={i} className={`slide${i === active ? ' is-active' : ''}`}
               aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
            {item}
          </div>
        ))}
      </div>
      {items.length > 1 && (
        <div className="carousel-controls">
          <button className="carousel-btn" onClick={() => goTo(active - 1)} aria-label="Previous">
            <i className={`fa fa-chevron-${vertical ? 'up' : 'left'}`} aria-hidden="true"></i>
          </button>
          <div className="dots">
            {items.map((_, i) => (
              <button key={i} className={`dot${i === active ? ' is-active' : ''}`}
                      onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`} />
            ))}
          </div>
          <button className="carousel-btn" onClick={() => goTo(active + 1)} aria-label="Next">
            <i className={`fa fa-chevron-${vertical ? 'down' : 'right'}`} aria-hidden="true"></i>
          </button>
        </div>
      )}
    </div>
  )
}
