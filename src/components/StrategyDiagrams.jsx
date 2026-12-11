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

// Before → after picture under each warning sign, keyed by the bullet's lead text.
const SIGNS = {
  'Coupled services.': ['1 service, 2 databases', '1 datasource per service'],
  'A secrets store full of non-secrets.': ['Hostnames in the vault', 'Only secrets in the vault'],
  'Everything central.': ['One huge shared file', 'Each app owns its config'],
  'Manual changes.': ['Console clicks', 'Code + drift check'],
  'Mixed metadata.': ['Where, how, what in one pile', 'Split and versioned'],
  'Pets, not cattle.': ['Built around env names', 'Explicit values'],
  'Profiles named after environments.': ['Named "qa" or "stage"', 'Named for what they do'],
  'Homegrown where a standard exists.': ['Custom code', 'Standard tool'],
  'Releases that depend on moving parts.': ['Reads a live branch', 'All in the artifact'],
}

export function SignFlow({ lead }) {
  if (!SIGNS[lead]) return null
  const [before, after] = SIGNS[lead]
  return (
    <div className="sign">
      <span className="sign-box bad"><span aria-hidden="true">✕ </span>{before}</span>
      <span aria-hidden="true">→</span>
      <span className="sign-box good"><span aria-hidden="true">✓ </span>{after}</span>
    </div>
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
