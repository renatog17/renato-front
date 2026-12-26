import { useState } from 'react'
import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { useEntrance } from '../../hooks/useEntrance'
import { education } from '../../data/education'
import { experiences } from '../../data/experiences'
import { usePreferences } from '../../contexts/Preferences'
import Section from '../common/Section'

export default function Journey() {
  const entrance = useEntrance()
  const { t, lang } = usePreferences()
  const [filter, setFilter] = useState(0)
  const rows = [
    ...education.map((item) => ({
      type: 1,
      years: item.years,
      name: item.title[lang],
      subtitle: item.school,
    })),
    ...experiences.map((item) => ({
      type: 2,
      years: item.years,
      name: item.company,
      subtitle: item.role?.[lang],
    })),
  ]
  const tools = (
    <div className="segmented" role="group" aria-label={t.filter}>
      {t.filters.map((label, i) => (
        <button key={label} aria-pressed={filter === i} onClick={() => setFilter(i)}>
          {label}
        </button>
      ))}
    </div>
  )
  return (
    <Section id="trajetoria" title={t.journey} tools={tools}>
      <ol className="timeline" key={filter} ref={entrance}>
        {rows
          .filter((row) => !filter || row.type === filter)
          .map(({ type, years, name, subtitle }) => {
            const Icon = type === 1 ? GraduationCap : BriefcaseBusiness
            return (
              <li key={name}>
                <div className="timeline-kind">
                  <Icon size={18} />
                  {type === 1 ? t.education : t.experience}
                </div>
                <div className="timeline-body">
                  <h3>{name}</h3>
                  {subtitle && <p>{subtitle}</p>}
                </div>
                {years && <span>{years}</span>}
              </li>
            )
          })}
      </ol>
    </Section>
  )
}
