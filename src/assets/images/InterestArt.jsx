const angles = Array.from({ length: 16 }, (_, i) => i * 11.25)

export default function InterestArt({ id }) {
  return (
    <svg
      className="interest-art"
      viewBox="0 0 140 85"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <g transform="translate(70 42)">
        {id === 'science' && (
          <>
            {angles.map((angle) => (
              <ellipse key={angle} rx="38" ry="13" transform={'rotate(' + angle + ')'} opacity=".72" />
            ))}
            <circle r="5" fill="currentColor" />
          </>
        )}
        {id === 'languages' && (
          <g transform="rotate(16)">
            {[9, 18, 28, 35].map((r) => (
              <ellipse key={r} rx={r} ry="35" />
            ))}
            <path d="M-35 0H35M-31 16H31M-31-16H31M-21 28h42M-21-28h42" />
            <path d="M-31-16Q-6-12 27 22" strokeWidth="3" stroke="var(--mint)" />
            <circle cx="-31" cy="-16" r="3" fill="var(--mint)" />
            <circle cx="27" cy="22" r="3" fill="var(--mint)" />
          </g>
        )}
        {id === 'personal' && (
          <g transform="rotate(-22)">
            <circle r="30" />
            <path d="M-24-17q25 6 49 0M-28-10q28 7 56 0M-25 17q25 6 50 0M-20 22q20 6 40 0" />
            {[45, 50, 56].map((r) => (
              <path key={r} d={'M-29-7A' + r + ' 10 0 1 0 29-7'} />
            ))}
            <path d="M46-26v12m-6-6h12M-48 9v10m-5-5h10" />
          </g>
        )}
      </g>
    </svg>
  )
}
