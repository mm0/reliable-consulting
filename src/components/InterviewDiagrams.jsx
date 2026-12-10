// Diagrams for the interview post. Styles are shared with MetadataFlow (.flow-*).
const ROUNDS = [
  { name: 'Round 1', energy: 100, review: 'positive' },
  { name: 'Round 2', energy: 75, review: 'positive' },
  { name: 'Round 3', energy: 50, review: 'positive' },
  { name: 'Last round (me)', energy: 25, review: 'unimpressed' },
]

export function Rounds() {
  return (
    <figure className="flow">
      <div className="flow-title">Usual process</div>
      <div className="rounds">
        {ROUNDS.map((r) => (
          <div key={r.name} className="flow-node">
            <div>{r.name}</div>
            <div className="energy" aria-label={`energy ${r.energy}%`}><span style={{ width: `${r.energy}%` }} /></div>
            <small>{r.review}</small>
          </div>
        ))}
      </div>
      <div className="flow-title">With a work session</div>
      <div className="flow-split">
        <div className="flow-node">Earlier rounds</div>
        <div className="flow-node strong">
          <div>Real task, done together</div>
          <small>up to 2-3 hours, both still keen</small>
        </div>
      </div>
      <figcaption>The bars show candidate energy.</figcaption>
    </figure>
  )
}

const Step = ({ children }) => (
  <>
    <div className="flow-arrow" aria-hidden="true">↓</div>
    <div className="flow-node">{children}</div>
  </>
)

export function Delegation() {
  return (
    <figure className="flow">
      <div className="flow-node strong">Candidate gets a real task</div>
      <Step>What do they hand off, to AI or a teammate?</Step>
      <Step>Do they explain it clearly?</Step>
      <Step>Do they check what comes back?</Step>
      <Step>Could someone else pick it up?</Step>
    </figure>
  )
}
