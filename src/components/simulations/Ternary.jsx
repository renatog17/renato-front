import { useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { usePreferences } from '../../contexts/Preferences'
import { maxDecimal, toTernary } from '../../simulations/ternary'

export default function Ternary() {
  const { t } = usePreferences()
  const [input, setInput] = useState('42')
  const result = toTernary(input)
  return (
    <div className="demo ternary">
      <h4>{t.convert}</h4>
      <label>
        {t.decimal}
        <input
          type="number"
          inputMode="numeric"
          min="0"
          max={maxDecimal}
          step="1"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          aria-invalid={!result}
          aria-describedby="ternary-value"
        />
      </label>
      <ArrowDown size={24} aria-hidden="true" />
      <output id="ternary-value">
        {result ? (
          <>
            <span>{t.ternary}</span>
            <span className="trits">
              {Array.from(result.digits, (digit, i) => (
                <b key={i} data-digit={digit}>
                  {digit}
                </b>
              ))}
            </span>
            <span className="demo-note">{t.decomposition}</span>
            <span className="powers">
              {result.terms.map(({ digit, power }, i) => (
                <span key={power}>
                  {i > 0 && ' + '}
                  {digit} × 3<sup>{power}</sup>
                </span>
              ))}
              {' = ' + result.value}
            </span>
          </>
        ) : (
          t.invalid
        )}
      </output>
    </div>
  )
}
