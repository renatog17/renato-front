import Section from '../common/Section'
import { usePreferences } from '../../contexts/Preferences'

function Route() {
  return (
    <svg viewBox="0 0 400 216" className="route" role="img" aria-label="São Paulo → Camaçari">
      <defs>
        <pattern id="geo" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle r="1" cx="1" cy="1" fill="var(--muted)" opacity=".5" />
        </pattern>
      </defs>
      <rect width="400" height="216" fill="url(#geo)" />
      <g fill="none" stroke="var(--accent)">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            opacity=".22"
            transform={'translate(' + i * 8 + ' ' + i * 3 + ')'}
            d="M15 217Q32 80 126 58T207-45M170 246Q179 167 216 174T329 71"
          />
        ))}
        <path d="M78 148Q159 16 304 77" strokeDasharray="4 6" strokeWidth="2" />
        {[
          [78, 148],
          [304, 77],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="11" fill="var(--tint)" />
            <circle cx={x} cy={y} r="4" fill="var(--accent)" />
          </g>
        ))}
      </g>
      <g fill="var(--text)" fontSize="14" textAnchor="middle">
        <text x="78" y="182">
          São Paulo
        </text>
        <text x="304" y="50">
          Camaçari
        </text>
      </g>
    </svg>
  )
}

export default function About() {
  const { t } = usePreferences()
  return (
    <Section id="sobre" title={t.about} illustration={<Route />}>
      <div className="biography">
        <p>{t.intro}</p>
        {t.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
