import { ArrowDown, ArrowDownRight } from 'lucide-react'
import { useEntrance } from '../../hooks/useEntrance'
import { usePreferences } from '../../contexts/Preferences'
import { profile } from '../../data/profile'
import { Location, ResumeLink, SocialLinks } from '../common/Links'
import Processor from '../simulations/Processor'

export default function Hero() {
  const entrance = useEntrance()
  const { t } = usePreferences()
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="intro" ref={entrance}>
          <p className="greeting flex items-center">
            <span aria-hidden="true">&gt;_</span>
            {t.greeting}
          </p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="role" lang="en">
            {profile.role}
            <span aria-hidden="true" />
          </p>
          <p className="statement">{t.statement}</p>
          <p className="summary">{t.summary}</p>
          <div className="hero-actions flex flex-wrap">
            <a className="action primary" href="#projetos">
              {t.explore}
              <ArrowDownRight size={19} />
            </a>
            <ResumeLink />
          </div>
          <div className="hero-meta flex flex-wrap items-center">
            <SocialLinks />
            <span className="separator" />
            <Location />
          </div>
        </div>
        <Processor />
      </div>
      <a className="scroll-cue" href="#sobre">
        <ArrowDown size={16} />
        {t.scroll}
      </a>
    </section>
  )
}
