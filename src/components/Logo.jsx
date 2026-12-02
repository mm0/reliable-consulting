// Three rising bars: a signal / uptime meter.
export default function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" role="img" aria-label="reliable.consulting logo">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="32" x2="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--accent-2)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect x="3" y="17" width="6.5" height="12" rx="1.5" fill="url(#logo-g)" />
      <rect x="12.75" y="10" width="6.5" height="19" rx="1.5" fill="url(#logo-g)" />
      <rect x="22.5" y="3" width="6.5" height="26" rx="1.5" fill="url(#logo-g)" />
    </svg>
  )
}
