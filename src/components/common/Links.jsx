import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { usePreferences } from '../../contexts/Preferences'
import { profile } from '../../data/profile'

export function ResumeLink() {
  const { lang, t } = usePreferences()
  return (
    <a className="action secondary" download href={profile.resume[lang]}>
      <Download size={18} />
      {t.resume}
    </a>
  )
}

export function Location() {
  const { lang } = usePreferences()
  return (
    <span className="location inline-flex items-center gap-2">
      <MapPin size={17} />
      {profile.location[lang]}
    </span>
  )
}

export function SocialLinks({ includeEmail = false }) {
  return (
    <>
      {profile.github && (
        <a href={profile.github} target="_blank" rel="noreferrer">
          <Github size={19} />
          GitHub
          <ArrowUpRight size={14} />
        </a>
      )}
      {profile.linkedin && (
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <Linkedin size={18} />
          LinkedIn
          <ArrowUpRight size={14} />
        </a>
      )}
      {includeEmail && profile.email && (
        <a href={'mailto:' + profile.email}>
          <Mail size={19} />
          {profile.email}
          <ArrowUpRight size={14} />
        </a>
      )}
    </>
  )
}
