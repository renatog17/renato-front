import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Section from '../common/Section'
import Dialog from '../common/Dialog'
import ProjectArt from '../../assets/images/ProjectArt'
import { projects } from '../../data/projects'
import { usePreferences } from '../../contexts/Preferences'
import { localize } from '../../utils/localize'

function ProjectDetail({ project, close }) {
  const { lang, t } = usePreferences()
  return (
    <Dialog title={project.name[lang]} onClose={close} className="project-dialog">
      <p className="project-stage">
        {t.status} · {t[project.status] || t.unknown}
      </p>
      <p>{project.description[lang]}</p>
      <h3>{t.objective}</h3>
      <p>{project.objective[lang]}</p>
      {project.features && (
        <>
          <h3>{t.features}</h3>
          <ul>
            {project.features[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      )}
      <h3>{t.stack}</h3>
      <p>{project.technologies.map((tech) => localize(tech, lang)).join(' · ') || t.unknown}</p>
    </Dialog>
  )
}

export default function Projects() {
  const { lang, t } = usePreferences()
  const [active, setActive] = useState(null)
  return (
    <Section id="projetos" title={t.projects}>
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.id} className={'project ' + project.id}>
            <ProjectArt id={project.id} />
            <div>
              {project.status && <span className="project-stage">{t[project.status]}</span>}
              <h3>{project.name[lang]}</h3>
              <p>{project.description[lang]}</p>
              <button
                onClick={() => setActive(project)}
                aria-haspopup="dialog"
                aria-label={t.details + ' — ' + project.name[lang]}
              >
                {t.details}
                <ArrowUpRight size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>
      {active && <ProjectDetail project={active} close={() => setActive(null)} />}
    </Section>
  )
}
