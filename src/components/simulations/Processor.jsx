import { useEffect, useRef, useState } from 'react'
import { Maximize2, Pause, Play, RotateCcw, StepForward } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { usePreferences } from '../../contexts/Preferences'
import { assembly, program, resetCpu, resultAddress, stepCpu } from '../../simulations/cpu'
import { binary, hex } from '../../simulations/alu'
import Chip from '../../assets/images/Chip'
import CircuitBoard from '../../assets/images/CircuitBoard'
import Dialog from '../common/Dialog'

function Readouts({ state }) {
  const { t } = usePreferences()
  const displays = [
    ['PC', hex(state.pc), 20, 65, 'M20 77H125L178 130', 178, 130],
    ['REG A', binary(state.A), 502, 65, 'M620 77H513L460 130', 460, 130],
    [t.alu, state.alu?.op ?? 'IDLE', 20, 377, 'M20 344H123L172 295', 172, 295],
    ['RAM', binary(state.ram[resultAddress]), 502, 377, 'M620 344H517L468 295', 468, 295],
  ]
  return (
    <svg className="readouts" viewBox="0 0 640 470" aria-hidden="true">
      {displays.map(([name, value, x, y, path, cx, cy], i) => (
        <g key={name}>
          <path d={path} stroke="var(--accent)" strokeOpacity=".62" strokeWidth="1" fill="none" />
          <circle cx={cx} cy={cy} r="7" fill="var(--accent)" opacity=".2" />
          <circle cx={cx} cy={cy} r="3" fill="var(--accent)" />
          <text x={x} y={i < 2 ? y - 24 : y} className="signal-label">
            {name}
          </text>
          <text x={x} y={i < 2 ? y : y + 24} className="signal-value" key={value}>
            {value}
          </text>
        </g>
      ))}
    </svg>
  )
}

// Highlight the path taken by the last completed instruction.
function transferPath(instruction) {
  if (!instruction || instruction.op === 'HLT') return null
  if (instruction.op === 'STORE') return 'M75 120H150V205H225'
  if (instruction.op === 'MOV') return instruction.target === 'A' ? 'M75 35V120' : 'M75 35H150V120H225'
  return instruction.source === 'B' ? 'M225 120H150V205H75V120' : 'M75 120V205V120'
}

function CpuInspector({ state }) {
  const { t } = usePreferences()
  const { pc, A, B, ram, alu } = state
  const transfer = !state.halted && transferPath(program[pc - 1])
  const values = [
    [t.control, program[pc].op],
    ['PC', hex(pc)],
    ['REG A', binary(A)],
    ['REG B', binary(B)],
    [t.alu, alu ? alu.left + (alu.op === 'ADD' ? ' + ' : ' − ') + alu.right + ' = ' + alu.value : '—'],
    ['RAM [0x10]', binary(ram[resultAddress])],
  ]
  return (
    <div className="cpu-inspector">
      <div>
        <h3>Assembly</h3>
        <ol>
          {program.map((line, i) => (
            <li key={i} aria-current={i === pc ? 'step' : undefined}>
              <span>{hex(i)}</span>
              {assembly(line)}
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h3>{t.architecture}</h3>
        <div className="architecture">
          <svg viewBox="0 0 300 240" preserveAspectRatio="none" aria-hidden="true">
            <path d="M75 35H225M75 120H225M75 205H225M75 35V205M225 35V205M150 35V205" />
            {transfer && <path key={pc} className="transfer" d={transfer} pathLength="100" />}
          </svg>
          {values.map(([name, value]) => (
            <div key={name}>
              {name}
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Processor() {
  const { t } = usePreferences()
  const [state, setState] = useState(resetCpu)
  const reduced = useReducedMotion()
  const [running, setRunning] = useState(!reduced)
  const [expanded, setExpanded] = useState(false)
  const [visible, setVisible] = useState(true)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!running || (!visible && !expanded)) return
    const timer = setTimeout(
      () => {
        if (state.halted) {
          setState(resetCpu())
        } else {
          const next = stepCpu(state)
          if (expanded && next.halted) setRunning(false)
          setState(next)
        }
      },
      state.halted ? 2200 : 1700,
    )
    return () => clearTimeout(timer)
  }, [running, state, visible, expanded])

  function togglePlay() {
    if (state.halted && !running) setState(resetCpu())
    setRunning(!running)
  }

  function step() {
    setRunning(false)
    setState(stepCpu)
  }

  function reset() {
    setRunning(false)
    setState(resetCpu())
  }

  function controls(inDialog) {
    return (
      <div className="cpu-console">
        <div className="instruction flex items-center">
          <i className={running && !state.halted ? 'live' : ''} />
          <span className="address">{hex(state.pc)}</span>
          <code>{assembly(program[state.pc])}</code>
        </div>
        <div className="flex items-center">
          <button
            className="icon-button playback"
            title={running ? t.pause : t.run}
            aria-label={running ? t.pause : t.run}
            onClick={togglePlay}
          >
            {running ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          </button>
          <button
            className="icon-button"
            title={t.step}
            aria-label={t.step}
            disabled={state.halted}
            onClick={step}
          >
            <StepForward size={18} />
          </button>
          <button className="icon-button" title={t.reset} aria-label={t.reset} onClick={reset}>
            <RotateCcw size={17} />
          </button>
          {!inDialog && (
            <>
              <span className="separator" />
              <button
                className="icon-button"
                title={t.expand}
                aria-label={t.expand}
                onClick={() => {
                  setRunning(false)
                  setExpanded(true)
                }}
              >
                <Maximize2 size={17} />
              </button>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={'cpu' + (running && visible && !state.halted ? ' running' : '')}
      role="group"
      aria-label={t.cpu}
    >
      <div className="chip-scene">
        <CircuitBoard />
        <Chip />
        <Readouts state={state} />
      </div>
      {controls(false)}
      {expanded && (
        <Dialog title={t.cpu} onClose={() => setExpanded(false)} className="processor-dialog">
          <CpuInspector state={state} />
          <p className="cpu-explain" aria-live={running ? 'off' : 'polite'}>
            {state.halted ? t.finished : t.instructions[state.pc]}
          </p>
          {controls(true)}
        </Dialog>
      )}
    </div>
  )
}
