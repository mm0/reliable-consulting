// Diagrams for the tech strategy post. Styles are shared with MetadataFlow (.flow-*).
const SIMMER = [
  ['S', 'implicity', 'Less configuration and custom code'],
  ['I', 'teration', 'Improvement never finishes'],
  ['M', 'odernization', 'Proven tools, old choices revisited'],
  ['M', 'odularity', 'Split problems and teams, not just code'],
  ['E', 'ntropy', 'Direct disorder, let teams self-guide'],
  ['R', 'esponsibility', 'Name bottlenecks, own what you ship'],
]

export function Simmer() {
  return (
    <figure className="flow">
      <div className="simmer">
        {SIMMER.map(([letter, rest, text]) => (
          <div key={letter + rest} className="flow-node">
            <div><span className="simmer-letter">{letter}</span>{rest}</div>
            <small>{text}</small>
          </div>
        ))}
      </div>
    </figure>
  )
}

export function Pdca() {
  return (
    <figure className="flow">
      <div className="pdca">
        <div className="flow-node">Plan →</div>
        <div className="flow-node">Do ↓</div>
        <div className="flow-node">↑ Act</div>
        <div className="flow-node">← Check</div>
      </div>
    </figure>
  )
}
