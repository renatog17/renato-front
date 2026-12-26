import { usePreferences } from '../../contexts/Preferences'
import { Location, ResumeLink, SocialLinks } from '../common/Links'
import Section from '../common/Section'

export default function Contact() {
  const { t } = usePreferences()
  return (
    <Section id="contato" title={t.contact}>
      <div>
        <p>{t.invite}</p>
        <div className="contact-links">
          <SocialLinks includeEmail />
          <ResumeLink />
        </div>
        <Location />
      </div>
    </Section>
  )
}
