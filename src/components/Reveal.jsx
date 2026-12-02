import useReveal from '../useReveal'

// Wrapper that fades its content in on scroll.
export default function Reveal({ className = '', delay = 0, children }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
