import { useState } from 'react'
import { useEntrance } from '../../hooks/useEntrance'
import { AudioWaveform, Binary, Cpu, Workflow } from 'lucide-react'
import Section from '../common/Section'
import Compiler from '../simulations/Compiler'
import Alu from '../simulations/Alu'
import Waves from '../simulations/Waves'
import Ternary from '../simulations/Ternary'
import { usePreferences } from '../../contexts/Preferences'
import { experiments } from '../../data/experiments'

const demos = { compiler: Compiler, processor: Alu, waves: Waves, ternary: Ternary }
const icons = { compiler: Workflow, processor: Cpu, waves: AudioWaveform, ternary: Binary }

export default function Laboratory() {
  const entrance = useEntrance()
  const { t, lang } = usePreferences()
  const [experiment, select] = useState(experiments[0])
  const Demo = demos[experiment.id]

  return (
    <Section id="experimentos" title={t.lab}>
      <div className="lab-choices" role="group" aria-label={t.choose}>
        {experiments.map((item) => {
          const Icon = icons[item.id]
          return (
            <button key={item.id} onClick={() => select(item)} aria-pressed={experiment === item}>
              <Icon size={19} />
              {item.label[lang]}
            </button>
          )
        })}
      </div>
      <div key={experiment.id} className="experiment" ref={entrance}>
        <div>
          <span className="experiment-status">{experiment.status[lang]}</span>
          <h3>{experiment.name[lang]}</h3>
          <p>{experiment.description[lang]}</p>
          <ul>
            {experiment.topics[lang].map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
        <Demo />
      </div>
    </Section>
  )
}
