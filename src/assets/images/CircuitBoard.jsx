import { Fragment, memo } from 'react'

// Each side uses the same projection as the package pins.
const projection = 'matrix(.88 .49 -.88 .49 320 269)'
const sides = [0, 90, 180, 270]

function makeTracks(side) {
  return Array.from({ length: 33 }, (_, i) => {
    const n = (i * 137 + side * 17) % 41
    const x = (i - 16) * 6.5
    const dir = x < 0 ? -1 : 1
    const start = 140 + n * 1.6 + (16 - Math.abs(i - 16)) * 3
    const turn = (18 + Math.abs(i - 16) * 5) * dir
    const length = 265 + n * 10
    const end = x + turn
    const d =
      'M' +
      x +
      ' 119V' +
      start +
      'l' +
      turn +
      ' ' +
      Math.abs(turn) +
      'V' +
      length +
      'l' +
      turn +
      ' ' +
      Math.abs(turn) +
      'v105'
    return { d, node: [end, start + Math.abs(turn)], n }
  })
}

const traces = sides.map(makeTracks)

function CircuitBoard() {
  return (
    <svg className="circuit-board" viewBox="-320 -235 1280 940" fill="none" aria-hidden="true">
      <defs>
        <pattern id="board-grid" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="var(--grid-color)" />
        </pattern>
        <radialGradient id="board-light">
          <stop stopColor="#008bff" stopOpacity=".34" />
          <stop offset=".5" stopColor="#0372e2" stopOpacity=".1" />
          <stop offset="1" stopColor="#0078db" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="via-light">
          <stop stopColor="#bfffff" />
          <stop offset=".13" stopColor="#5de7ff" />
          <stop offset=".22" stopColor="#00acff" stopOpacity=".65" />
          <stop offset="1" stopColor="#007dff" stopOpacity="0" />
        </radialGradient>
        <g id="via">
          <circle r="13" fill="url(#via-light)" />
          <circle r="1.45" fill="#c4f9ff" />
        </g>
      </defs>
      <rect x="-320" y="-320" width="1280" height="1100" fill="url(#board-grid)" />
      <ellipse cx="320" cy="240" rx="478" ry="370" fill="url(#board-light)" />
      <g transform={projection} strokeLinejoin="round">
        {traces.map((tracks, side) => (
          <g key={side} transform={'rotate(' + sides[side] + ')'}>
            {tracks.map(({ d, node, n }, i) => (
              <Fragment key={i}>
                <path
                  d={d}
                  stroke={n % 4 === 0 ? '#119eff' : 'var(--track)'}
                  strokeWidth={n % 4 === 0 ? 1.3 : 0.85}
                  opacity={0.14 + (n % 9) * 0.052}
                />
                {n % 4 === 1 && (
                  <circle
                    cx={node[0]}
                    cy={node[1]}
                    r="2.8"
                    fill="var(--bg)"
                    stroke="#138ef5"
                    strokeWidth=".9"
                    opacity=".8"
                  />
                )}
                {n % 5 === 0 && <use href="#via" x={node[0]} y={node[1]} />}
                {n % 9 === 0 && <use href="#via" x={node[0]} y={node[1] + 75} />}
                {n % 6 === 0 && (
                  <path
                    d={d}
                    className="pulse-track"
                    pathLength="100"
                    stroke="#6ee7ff"
                    strokeWidth="1.7"
                    style={{
                      animationDelay: -n / 6 + 's',
                      animationDirection: side % 2 ? 'reverse' : 'normal',
                    }}
                  />
                )}
              </Fragment>
            ))}
          </g>
        ))}
      </g>
      {Array.from({ length: 105 }, (_, i) => (
        <circle
          key={i}
          cx={((i * 287) % 941) - 150}
          cy={((i * i * 61) % 607) - 50}
          r={i % 12 === 0 ? 1.5 : 0.9}
          fill="#54ceff"
          opacity={0.18 + (i % 7) / 10}
        />
      ))}
    </svg>
  )
}

export default memo(CircuitBoard)
