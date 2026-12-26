import { calculate, hex } from '../alu/index.js'

export const resultAddress = 0x10
// Instruction memory is separate from the 256-byte data RAM.
export const program = [
  { op: 'MOV', target: 'A', source: 5 },
  { op: 'MOV', target: 'B', source: 3 },
  { op: 'ADD', target: 'A', source: 'B' },
  { op: 'STORE', target: resultAddress, source: 'A' },
  { op: 'SUB', target: 'A', source: 2 },
  { op: 'ADD', target: 'A', source: 'B' },
  { op: 'STORE', target: resultAddress, source: 'A' },
  { op: 'HLT' },
]

export function assembly({ op, target, source }) {
  if (op === 'HLT') return op
  const dest = op === 'STORE' ? '[' + hex(target) + ']' : target
  return op + ' ' + dest + ', ' + source
}

export function resetCpu() {
  return { pc: 0, A: 0, B: 0, ram: new Uint8Array(256), halted: false, alu: null }
}

export function stepCpu(state) {
  if (state.halted) return state
  const { op, target, source } = program[state.pc]
  const operand = typeof source === 'string' ? state[source] : source
  const next = { ...state, pc: state.pc + 1 }
  switch (op) {
    case 'MOV':
      next[target] = operand
      break
    case 'ADD':
    case 'SUB':
      next.alu = { op, left: state[target], right: operand, ...calculate(op, state[target], operand) }
      next[target] = next.alu.value
      break
    case 'STORE':
      next.ram = state.ram.slice()
      next.ram[target] = operand
      break
    case 'HLT':
      next.pc = state.pc
      next.halted = true
      break
    default:
      throw new RangeError('Unknown instruction')
  }
  return next
}
