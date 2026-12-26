import { useState } from 'react'
import { usePreferences } from '../../contexts/Preferences'
import { sampleWaves } from '../../simulations/waves'

export default function Waves() {
  const { t } = usePreferences()
  const [low, setLow] = useState(3)
  const [high, setHigh] = useState(8)
  const samples = sampleWaves(low, high)
  function curve(key, center, amplitude) {
    return samples
      .map((point) => point.time * 480 + ',' + (center - amplitude * point[key]).toFixed(2))
      .join(' ')
  }
  return (
    <div className="demo">
      <h4>{t.signal}</h4>
      <svg
        viewBox="0 0 510 254"
        className="wave-display"
        role="img"
        aria-label={t.sum + ' — ' + low + ' Hz + ' + high + ' Hz'}
      >
        <g transform="translate(15 5)" fill="none" stroke="var(--border)">
          {[40, 109, 198].map((y) => (
            <path key={y} d={'M0 ' + y + 'h480'} />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={'M' + i * 48 + ' 0v248'} strokeDasharray="2 6" />
          ))}
          <polyline points={curve('a', 40, 27)} stroke="var(--mint)" strokeWidth="2" />
          <polyline points={curve('b', 109, 27)} stroke="var(--violet)" strokeWidth="2" />
          <polyline points={curve('sum', 198, 29)} stroke="var(--accent)" strokeWidth="2.5" />
        </g>
      </svg>
      <div className="wave-axis flex justify-between">
        <span>0</span>
        <span>{t.seconds}</span>
        <span>1</span>
      </div>
      <div className="sliders">
        {[
          [low, setLow, 'A'],
          [high, setHigh, 'B'],
        ].map(([value, set, name]) => (
          <label key={name}>
            <span>
              {t.frequency} {name} <b>{value} Hz</b>
            </span>
            <input
              type="range"
              min="1"
              max="18"
              value={value}
              aria-valuetext={value + ' Hz'}
              onChange={(e) => set(e.target.valueAsNumber)}
            />
          </label>
        ))}
      </div>
      <p className="demo-note">
        {t.sum} = sin(2π · {low}t) + 0.6 sin(2π · {high}t)
      </p>
    </div>
  )
}
