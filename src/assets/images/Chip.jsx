import { memo } from 'react'

const iso = (y) => 'matrix(.88 .49 -.88 .49 320 ' + y + ')'
const sides = [0, 90, 180, 270]
const pins = Array.from({ length: 33 }, (_, i) => (i - 16) * 6.5)

function Plate({ y, size, radius, fill, stroke, width = 1 }) {
  return (
    <rect
      transform={iso(y)}
      x={-size}
      y={-size}
      width={size * 2}
      height={size * 2}
      rx={radius}
      fill={fill}
      stroke={stroke}
      strokeWidth={width}
    />
  )
}

function Chip() {
  return (
    <svg className="chip" viewBox="0 0 640 470" aria-hidden="true">
      <defs>
        <linearGradient id="metal" x2="1" y2=".55">
          <stop stopColor="#1a304f" />
          <stop offset=".29" stopColor="#718197" />
          <stop offset=".38" stopColor="#2d4663" />
          <stop offset=".77" stopColor="#091932" />
          <stop offset="1" stopColor="#466987" />
        </linearGradient>
        <linearGradient id="edge" gradientUnits="userSpaceOnUse" x1="-113" y1="113" x2="113" y2="-113">
          <stop stopColor="#385170" />
          <stop offset=".04" stopColor="#13283f" />
          <stop offset=".47" stopColor="#1b3956" />
          <stop offset=".50" stopColor="#537391" />
          <stop offset=".53" stopColor="#0e1c32" />
          <stop offset=".94" stopColor="#071224" />
          <stop offset="1" stopColor="#2c455d" />
        </linearGradient>
        <linearGradient id="face" x1="0" x2="1" y2=".8">
          <stop stopColor="#374d67" />
          <stop offset=".21" stopColor="#1f3651" />
          <stop offset=".56" stopColor="#11233b" />
          <stop offset="1" stopColor="#0a1526" />
        </linearGradient>
        <linearGradient id="neon" x2="1" y2=".28">
          <stop stopColor="#008bff" />
          <stop offset=".26" stopColor="#84f7ff" />
          <stop offset=".45" stopColor="#119bff" />
          <stop offset=".76" stopColor="#00c3ff" />
          <stop offset="1" stopColor="#74faff" />
        </linearGradient>
        <linearGradient id="pin" x2="0" y2="1">
          <stop stopColor="#152d47" />
          <stop offset=".28" stopColor="#3a82c4" />
          <stop offset=".34" stopColor="#acddff" />
          <stop offset=".5" stopColor="#376294" />
          <stop offset=".78" stopColor="#113155" />
          <stop offset="1" stopColor="#66bbff" />
        </linearGradient>
        <filter id="blue-blur" x="-.5" y="-.5" width="2" height="2">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="blue-bloom" x="-.7" y="-.7" width="2.4" height="2.4">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <pattern id="grain" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0h3" stroke="#a9d6f8" strokeWidth=".3" opacity=".22" />
        </pattern>
        <g id="pin-shape">
          <path fill="#081427" d="M-2 108h6v26h-6z" />
          <path fill="url(#pin)" stroke="#4073a0" strokeWidth=".35" d="M-1.9 107h3.8v24h-3.8z" />
          <rect x="-1.9" y="126" width="3.8" height="3" fill="#4dbbff" />
        </g>
        <g id="pins">
          {pins.map((x) => (
            <use key={x} href="#pin-shape" x={x} />
          ))}
          {pins
            .filter((x) => x % 26 === 0)
            .map((x) => (
              <rect key={x} x={x - 1.6} y="120" width="3" height="9" fill="#c1ffff" />
            ))}
        </g>
        <g id="solder">
          {pins.map((x) => (
            <path
              key={x}
              transform={'translate(' + x + ' 0)'}
              fill="url(#pin)"
              stroke="#06132b"
              strokeWidth=".42"
              d="M-2 104h4v8l9 9v12H7v-10l-9-9Z"
            />
          ))}
        </g>
      </defs>
      <g filter="url(#blue-bloom)">
        <Plate y={268} size={126} radius={17} fill="#006aff" stroke="#00bfff" width={5} />
      </g>
      <Plate y={269} size={119} radius={12} fill="#02060c" stroke="#37c5ff" />
      <g transform={iso(266)}>
        {sides.map((a) => (
          <use key={a} href="#pins" transform={'rotate(' + a + ')'} />
        ))}
      </g>
      {[263, 260, 257, 254].map((y) => (
        <Plate key={y} y={y} size={117} radius={10} fill="url(#edge)" stroke="#070e1c" width={2} />
      ))}
      <Plate y={251} size={117} radius={10} fill="#071323" stroke="url(#metal)" width={2} />
      <g filter="url(#blue-blur)">
        <Plate y={244} size={112} radius={11} fill="none" stroke="#02c4ff" width={13} />
      </g>
      <Plate y={247} size={112} radius={10} fill="#00aaff" stroke="#70ffff" width={2} />
      <Plate y={242} size={113} radius={10} fill="url(#edge)" stroke="#286fac" />
      <Plate y={239} size={113} radius={10} fill="#0a1527" stroke="#5483ac" />
      <Plate y={235} size={113} radius={10} fill="url(#edge)" stroke="#1e5187" width={1.6} />
      <g transform={iso(230)}>
        <use href="#solder" />
        <use href="#solder" transform="scale(-1 1) rotate(90)" />
      </g>
      <Plate y={228} size={113} radius={10} fill="#07121f" stroke="url(#metal)" />
      <Plate y={223} size={113} radius={10} fill="url(#edge)" stroke="#050a14" width={1.7} />
      <g filter="url(#blue-blur)">
        <Plate y={216} size={110} radius={10} fill="none" stroke="#00bfff" width={14} />
      </g>
      <Plate y={220} size={109} radius={10} fill="#03aaff" stroke="#59eaff" width={2} />
      <Plate y={216} size={109} radius={10} fill="#bdffff" stroke="url(#neon)" width={2} />
      <Plate y={213} size={111} radius={10} fill="url(#edge)" stroke="#01132a" />
      {[210, 207, 204, 201, 198, 195].map((y) => (
        <Plate key={y} y={y} size={111} radius={10} fill="url(#edge)" stroke="url(#edge)" width={2} />
      ))}
      <Plate y={192} size={111} radius={10} fill="url(#metal)" stroke="#6593b8" width={1.2} />
      <Plate y={190} size={109} radius={9} fill="#0c1c32" stroke="#9dc6e7" width={1.1} />
      <Plate y={190} size={104} radius={7} fill="url(#face)" stroke="url(#neon)" width={1.5} />
      <Plate y={190} size={103} radius={8} fill="url(#grain)" />
      <g transform={iso(190)}>
        {sides.map((a) => (
          <g key={a} transform={'rotate(' + a + ')'}>
            <path
              d="M-96 27V-80l16-16H30M-96-13v-43m-4 54h8"
              stroke="#6388ae"
              opacity=".6"
              fill="none"
              strokeWidth=".65"
            />
            {pins.slice(0, 12).map((x) => (
              <path key={x} d={'M' + (x * 0.68 + 83) + ' -96v4'} stroke="#9cbdd3" strokeWidth="1" />
            ))}
            <circle cx="-90" cy="-90" r="2.1" fill="#84e2ff" />
          </g>
        ))}
        <path fill="#9deeff" d="M-89 88h11l-11-11z" />
        <g transform="translate(-57 -37) scale(2)">
          <path
            fill="#e7f6ff"
            d="M1 29V1h16.5a9.5 9.5 0 0 1 2 18.8L29 29h-8l-13-14h9a4 4 0 0 0 0-8H7v22z"
          />
          <path
            fill="#41ccff"
            fillRule="evenodd"
            d="M36 1h14l7 7v14l-7 7H36l-7-7V8zm2.5 6L35 10.5v9l3.5 3.5h9l3.5-3.5v-9L47.5 7z"
          />
        </g>
        <text y="48" textAnchor="middle" fill="#9bc7e4" fontSize="14" letterSpacing="3" fontWeight="600">
          8-BIT CPU
        </text>
      </g>
    </svg>
  )
}

export default memo(Chip)
