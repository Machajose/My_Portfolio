// Small moving illustrations, one per project. Animation is defined in index.css.

function Hakika() {
  const cells = [0, 1, 2, 4, 5, 7, 8, 10, 13, 14, 16, 17, 19, 20, 22, 24]
  return (
    <svg viewBox="0 0 200 130" aria-hidden="true">
      <rect x="55" y="10" width="90" height="110" rx="8" fill="#fff" />
      {cells.map((n) => (
        <rect key={n} x={75 + (n % 5) * 10} y={38 + Math.floor(n / 5) * 10} width="9" height="9" fill="#0f2a22" />
      ))}
      <rect className="art-scan" x="62" y="34" width="76" height="3" rx="1.5" fill="#e4597b" />
    </svg>
  )
}

function Harvestly() {
  return (
    <svg viewBox="0 0 200 130" aria-hidden="true">
      <rect x="18" y="18" width="118" height="34" rx="17" fill="#fff" />
      <rect x="34" y="32" width="80" height="6" rx="3" fill="#b5d3c8" />
      <g className="art-pop">
        <rect x="56" y="66" width="128" height="46" rx="20" fill="#1b7a5f" />
        <rect x="74" y="79" width="92" height="6" rx="3" fill="#fff" />
        <rect x="74" y="93" width="60" height="6" rx="3" fill="#bfe8da" />
        <circle cx="180" cy="68" r="8" fill="#e4597b" />
      </g>
    </svg>
  )
}

function Atlas() {
  return (
    <svg viewBox="0 0 200 130" aria-hidden="true">
      <circle cx="100" cy="65" r="50" fill="none" stroke="#29ab87" strokeWidth="2" />
      {[50, 34, 16].map((rx, i) => (
        <ellipse key={rx} className="art-turn" style={{ animationDelay: `${-i * 1.3}s` }} cx="100" cy="65" rx={rx} ry="50" fill="none" stroke="#29ab87" strokeWidth="1.5" />
      ))}
      <circle cx="120" cy="45" r="7" fill="#e4597b" />
    </svg>
  )
}

function Sentry() {
  return (
    <svg viewBox="0 0 200 130" aria-hidden="true">
      <rect x="20" y="10" width="160" height="110" rx="10" fill="#0f2a22" />
      <g className="art-walk">
        <ellipse cx="80" cy="82" rx="26" ry="15" fill="#8ff0cf" />
        <circle cx="108" cy="66" r="10" fill="#8ff0cf" />
        <path d="M108 57l-2-11M113 59l8-9M64 94v16M78 96v14M90 96v14M100 92v18" stroke="#8ff0cf" strokeWidth="4" strokeLinecap="round" />
        <rect x="48" y="40" width="78" height="76" fill="none" stroke="#ff8fab" strokeWidth="2" strokeDasharray="10 6" />
      </g>
    </svg>
  )
}

const art = { hakika: Hakika, harvestly: Harvestly, atlas: Atlas, sentry: Sentry }

export default function Art({ id }) {
  const Piece = art[id]
  return <Piece />
}
