function Menu() {
  return (
    <g transform="translate(88 22) rotate(12 45 65)">
      <rect x="0" y="0" width="94" height="146" rx="11" />
      <path d="M36 9h22M36 137h22M12 68h70M12 109h70" />
      <path d="M21 50h52M25 46a22 20 0 0 1 44 0zM47 26v-5M44 21h6" strokeWidth="2.5" />
      {[0, 16, 32].map((y) => (
        <path d="M13 79h36m17 0h14" key={y} transform={'translate(0 ' + y + ')'} />
      ))}
      <g transform="translate(-31 85) rotate(-18)">
        <rect width="62" height="62" rx="7" />
        {[
          [9, 9],
          [37, 9],
          [9, 37],
        ].map(([x, y]) => (
          <g key={x + '-' + y}>
            <rect x={x} y={y} width="15" height="15" strokeWidth="3" />
            <rect x={x + 6} y={y + 6} width="3" height="3" />
          </g>
        ))}
        <path d="M30 8v23H8M31 52V38h7v7h7v8M52 29h-7v8h8v7" strokeWidth="3" fill="none" />
      </g>
    </g>
  )
}
function Ledger() {
  return (
    <g transform="translate(56 42) skewY(-10)">
      <rect x="14" y="14" width="139" height="117" rx="7" />
      <rect x="7" y="7" width="139" height="117" rx="7" />
      <rect width="139" height="117" rx="7" />
      <path d="M0 21h139M10 11h4m4 0h4m4 0h4M14 99h110" />
      {[18, 34, 28, 44, 56].map((h, i) => (
        <rect
          key={i}
          x={17 + i * 20}
          y={98 - h}
          width="11"
          height={h}
          fill="currentColor"
          fillOpacity=".23"
        />
      ))}
      <path d="m18 66 22-19 24 7 49-31M97 23h16v15" fill="none" strokeWidth="3" />
    </g>
  )
}
function Afeto() {
  return (
    <g transform="translate(49 23)">
      <path d="M0 141h154v9H0zm9-9h136v9H9zM9 53h136v9H9zM0 53l77-51 77 51z" />
      <path d="M77 45C39 18 70 10 77 24c7-14 38-6 0 21Z" fill="currentColor" stroke="none" />
      {[18, 50, 82, 114].map((x) => (
        <g key={x} transform={'translate(' + x + ' 62)'}>
          <path d="M0 0h21v6h-3v58h3v6H0v-6h3V6H0zM3 6h15M3 64h15M8 11v48M13 11v48" />
        </g>
      ))}
    </g>
  )
}
function Bingo() {
  return (
    <g>
      {[
        [86, 69, 12, -25],
        [162, 73, 35, 18],
        [124, 125, 8, -10],
      ].map(([x, y, n, r]) => (
        <g key={n} transform={'translate(' + x + ' ' + y + ') rotate(' + r + ')'}>
          <circle r="45" />
          <path d="M-38 0a38 38 0 0 1 38-38" fill="none" strokeWidth="3" />
          <circle r="28" fill="currentColor" fillOpacity=".12" />
          <text
            textAnchor="middle"
            y="10"
            fontSize="30"
            fill="currentColor"
            stroke="none"
            fontWeight="600"
          >
            {n}
          </text>
        </g>
      ))}
    </g>
  )
}
const art = { cardappio: Menu, mei: Ledger, afeto: Afeto, bingo: Bingo }
export default function ProjectArt({ id }) {
  const Graphic = art[id]
  return (
    <svg
      viewBox="0 0 250 192"
      aria-hidden="true"
      className="project-art"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="var(--panel)"
      strokeLinejoin="round"
    >
      <circle cx="125" cy="96" r="91" strokeDasharray="1 6" fill="none" opacity=".45" />
      <circle cx="125" cy="96" r="113" strokeWidth=".5" fill="none" opacity=".2" />
      {Graphic && <Graphic />}
    </svg>
  )
}
