import { sections } from '../../data/profile'
import { usePreferences } from '../../contexts/Preferences'

export default function Section({ id, title, children, tools, illustration }) {
  const { t } = usePreferences()
  const index = sections.indexOf(id)
  return (
    <section className="section" id={id} aria-labelledby={id + '-title'}>
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="section-marker" aria-hidden="true">
              0{index}
              <span>/</span>
              {t.nav[index]}
            </p>
            <h2 id={id + '-title'}>{title}</h2>
          </div>
          {tools}
          {illustration}
        </div>
        {children}
      </div>
    </section>
  )
}
