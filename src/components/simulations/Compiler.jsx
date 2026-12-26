import { useState } from 'react'
import { usePreferences } from '../../contexts/Preferences'

const samples = [
  'int x = 2 + 3;',
  'int | x | = | 2 | + | 3 | ;',
  'x ← (+ 2 3)',
  'int + int → int',
  'MOV A, 2  ·  ADD A, 3',
]

export default function Compiler() {
  const { t } = usePreferences()
  const [active, setActive] = useState(2)
  return (
    <div className="demo compiler">
      <h4>{t.compilation}</h4>
      <ol>
        {t.stages.map((name, i) => (
          <li key={name}>
            <button aria-pressed={active === i} onClick={() => setActive(i)}>
              <span>0{i + 1}</span>
              <strong>{name}</strong>
              <code>{samples[i]}</code>
            </button>
          </li>
        ))}
      </ol>
      <p className="demo-note" aria-live="polite">
        {t.steps[active]}
      </p>
    </div>
  )
}
