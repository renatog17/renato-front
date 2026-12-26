import { useState } from 'react'
import { operations, binary, calculate } from '../../simulations/alu'
import { usePreferences } from '../../contexts/Preferences'

function BitRow({ name, value, set }) {
  const { t } = usePreferences()
  return (
    <div className="bits">
      <strong>{name}</strong>
      {Array.from(binary(value), (bit, i) => (
        <button
          key={i}
          aria-label={bit + ' — ' + name + ' — ' + t.flip + ' ' + (7 - i)}
          aria-pressed={bit === '1'}
          onClick={() => set(value ^ (1 << (7 - i)))}
        >
          {bit}
        </button>
      ))}
      <span>{value}</span>
    </div>
  )
}

export default function Alu() {
  const { t } = usePreferences()
  const [a, setA] = useState(5)
  const [b, setB] = useState(3)
  const [op, setOp] = useState('ADD')
  const { value, zero, carry } = calculate(op, a, b)
  return (
    <div className="demo alu">
      <h4>{t.aluTitle}</h4>
      <BitRow name="A" value={a} set={setA} />
      <BitRow name="B" value={b} set={setB} />
      <svg viewBox="0 0 360 115" aria-hidden="true">
        <path
          d="M92 0V16H133V29M268 0V16H227V29M180 85V115"
          stroke="var(--accent)"
          fill="none"
          strokeWidth="1.5"
        />
        <path
          d="M82 29H154L180 48 206 29H278L237 88H123Z"
          fill="var(--tint)"
          stroke="var(--accent)"
          strokeWidth="2"
        />
        <text x="180" y="73" textAnchor="middle" fill="var(--accent)" fontSize="18">
          {op}
        </text>
      </svg>
      <output>
        {t.result} <strong>{binary(value)}</strong> ({value})
      </output>
      <div className="flags">
        Zero = {Number(zero)} · {op === 'SUB' ? t.borrow : t.carry} = {Number(carry)}
      </div>
      <div className="segmented" role="group" aria-label={t.op}>
        {operations.map((item) => (
          <button key={item} aria-pressed={op === item} onClick={() => setOp(item)}>
            {item}
          </button>
        ))}
      </div>
      <p className="demo-note">{t.bitHelp}</p>
    </div>
  )
}
