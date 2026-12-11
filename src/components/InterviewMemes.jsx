// Own-drawn cartoons for the interview post. Colors come from the theme via currentColor and vars.
const Person = ({ x, y, mood = 'happy', arms = 'down' }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <circle cx="0" cy="0" r="18" />
    <circle cx="-6" cy="-3" r="1.5" />
    <circle cx="6" cy="-3" r="1.5" />
    <path d={mood === 'happy' ? 'M-7 6 Q0 13 7 6' : 'M-7 10 Q0 3 7 10'} />
    <path d="M0 18 V54 M0 54 L-12 76 M0 54 L12 76" />
    <path d={arms === 'stop' ? 'M0 30 L24 20 M0 30 L-14 48' : arms === 'point' ? 'M0 30 L28 26 M0 30 L-14 18' : 'M0 30 L-16 46 M0 30 L16 46'} />
  </g>
)

const Panel = ({ label, children }) => (
  <svg className="meme-panel" viewBox="0 0 320 120" role="img" aria-label={label}>{children}</svg>
)

export function NoYes() {
  return (
    <figure className="meme">
      <Panel label="Saying no to inverting a binary tree on a whiteboard">
        <Person x={50} y={28} mood="sad" arms="stop" />
        <text x="105" y="55">Invert a binary tree</text>
        <text x="105" y="78">on this whiteboard</text>
      </Panel>
      <Panel label="Saying yes to setting up Jenkins together">
        <Person x={50} y={28} arms="point" />
        <text x="105" y="55">Let&apos;s set up</text>
        <text x="105" y="78">Jenkins together</text>
      </Panel>
    </figure>
  )
}

const Battery = ({ level }) => (
  <g transform="translate(95 18)">
    <rect width="120" height="44" rx="6" fill="none" stroke="currentColor" strokeWidth="3" />
    <rect x="122" y="13" width="8" height="18" rx="2" fill="currentColor" />
    <rect x="6" y="6" width={108 * level} height="32" rx="3" fill={level > 0.5 ? '#2fa86b' : '#d9463b'} />
  </g>
)

export function Energy() {
  return (
    <figure className="meme">
      <Panel label="Round one: battery full and excited">
        <Person x={45} y={28} />
        <Battery level={1} />
        <text x="95" y="82" className="small">Round 1</text>
        <text x="95" y="106">&quot;So excited!&quot;</text>
      </Panel>
      <Panel label="Round five: battery nearly empty and worn out">
        <Person x={45} y={28} mood="sad" />
        <Battery level={0.1} />
        <text x="95" y="82" className="small">Round 5</text>
        <text x="95" y="106">&quot;Sure... a loop...&quot;</text>
      </Panel>
    </figure>
  )
}

export function Calendar() {
  return (
    <figure className="meme">
      <Panel label="A calendar invite that says 30 minutes">
        <rect x="95" y="20" width="130" height="85" rx="6" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M95 46 H225 M125 12 V28 M195 12 V28" stroke="currentColor" strokeWidth="3" />
        <text x="160" y="85" textAnchor="middle">30 min</text>
      </Panel>
      <Panel label="Two hours later both are still typing and happy">
        <Person x={50} y={28} />
        <Person x={270} y={28} />
        <text x="160" y="40" textAnchor="middle" className="small">hour two</text>
        <text x="160" y="72" textAnchor="middle">&quot;Just one more</text>
        <text x="160" y="95" textAnchor="middle">plugin&quot;</text>
      </Panel>
    </figure>
  )
}
