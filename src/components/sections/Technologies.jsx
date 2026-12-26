import { useState } from 'react'
import { useEntrance } from '../../hooks/useEntrance'
import { Braces, Database, Cpu, Server, PanelsTopLeft } from 'lucide-react'
import { usePreferences } from '../../contexts/Preferences'
import { technologies } from '../../data/technologies'
import { localize } from '../../utils/localize'
import Section from '../common/Section'

const icons = { backend: Server, frontend: PanelsTopLeft, data: Database, infra: Braces, computing: Cpu }

export default function Technologies() {
  const entrance = useEntrance('X')
  const { t, lang } = usePreferences()
  const [active, setActive] = useState(0)
  const category = technologies[active]
  return (
    <Section id="tecnologias" title={t.tech}>
      <div className="knowledge">
        <div className="branches" role="group" aria-label={t.area}>
          {technologies.map(({ id, name }, i) => {
            const Icon = icons[id]
            return (
              <button key={id} aria-pressed={i === active} onClick={() => setActive(i)}>
                <Icon size={19} />
                {name[lang]}
              </button>
            )
          })}
        </div>
        <svg viewBox="0 0 160 300" preserveAspectRatio="none" aria-hidden="true" className="wiring">
          {technologies.map(({ id }, i) => {
            const y = i * 60 + 30
            return (
              <path
                key={id}
                d={'M0 ' + y + 'H40L120 150H160'}
                fill="none"
                stroke={i === active ? 'var(--accent)' : 'var(--border)'}
                strokeWidth={i === active ? 2 : 1}
              />
            )
          })}
          <circle cx="120" cy="150" r="5" fill="var(--accent)" />
        </svg>
        <div key={category.id} className="tech-groups" ref={entrance}>
          {category.groups.map(({ level, items }) => (
            <div className={'technology ' + level} key={level}>
              <h3>{t[level]}</h3>
              <ul>
                {items.map((item) => (
                  <li key={localize(item, lang)}>{localize(item, lang)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
