import Section from '../common/Section'
import { usePreferences } from '../../contexts/Preferences'
import { interests } from '../../data/interests'
import InterestArt from '../../assets/images/InterestArt'

export default function Interests() {
  const { t, lang } = usePreferences()
  return (
    <Section id="interesses" title={t.interests}>
      <div className="interests-grid">
        {interests.map(({ id, name, items, levels }) => (
          <div key={id}>
            <InterestArt id={id} />
            <h3>{name[lang]}</h3>
            <ul>
              {items[lang].map((item, i) => (
                <li key={item}>
                  {item}
                  {levels && <span>{levels[lang][i]}</span>}
                  {item === 'Esporte Clube Bahia' && <i className="bahia" aria-hidden="true" />}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
