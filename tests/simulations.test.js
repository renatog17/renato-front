import test from 'node:test'
import assert from 'node:assert/strict'
import { binary, calculate, hex } from '../src/simulations/alu/index.js'
import { assembly, program, resetCpu, stepCpu, resultAddress } from '../src/simulations/cpu/index.js'
import { sampleWaves } from '../src/simulations/waves/index.js'
import { toTernary, maxDecimal } from '../src/simulations/ternary/index.js'

test('CPU executes the displayed instructions in order and halts', () => {
  let state = resetCpu()
  const expected = [
    [5, 0, 0],
    [5, 3, 0],
    [8, 3, 0],
    [8, 3, 8],
    [6, 3, 8],
    [9, 3, 8],
    [9, 3, 9],
    [9, 3, 9],
  ]
  assert.equal(program.length, expected.length)
  for (const [i, line] of program.entries()) {
    assert.equal(state.pc, i)
    assert.ok(assembly(line).startsWith(line.op))
    state = stepCpu(state)
    assert.deepEqual([state.A, state.B, state.ram[resultAddress]], expected[i])
    assert.equal(state.halted, i === program.length - 1)
  }
  assert.equal(stepCpu(state), state)
  assert.equal(assembly(program[3]), 'STORE [0x10], A')
})

test('CPU stores never change previous memory snapshots', () => {
  const state = resetCpu()
  const final = program.reduce(stepCpu, state)
  assert.equal(state.ram[resultAddress], 0)
  assert.equal(final.ram[resultAddress], 9)
  assert.deepEqual(state, resetCpu())
})

test('8-bit arithmetic wraps and records carry, borrow and zero', () => {
  assert.deepEqual(calculate('ADD', 255, 1), { value: 0, zero: true, carry: true })
  assert.deepEqual(calculate('SUB', 0, 1), { value: 255, zero: false, carry: true })
  assert.equal(calculate('AND', 5, 3).value, 1)
  assert.equal(calculate('OR', 5, 3).value, 7)
  assert.equal(calculate('XOR', 5, 3).value, 6)
  assert.throws(() => calculate('NO', 5, 3), RangeError)
  assert.equal(binary(5), '00000101')
  assert.equal(hex(15), '0x0F')
})

test('wave frequencies correspond to one second of samples', () => {
  const samples = sampleWaves(1, 3, 100)
  assert.equal(samples[0].time, 0)
  assert.equal(samples[100].time, 1)
  assert.equal(samples[25].a, 1)
  assert.equal(samples[25].b, -0.6)
  for (const sample of samples) assert.equal(sample.sum, sample.a + sample.b)
})

test('ternary digits and powers reproduce the input', () => {
  for (const n of [0, 1, 2, 3, 9, 42, 254, maxDecimal]) {
    const { digits, terms } = toTernary(String(n))
    assert.equal(parseInt(digits, 3), n)
    assert.equal(
      terms.reduce((sum, term) => sum + term.digit * 3 ** term.power, 0),
      n,
    )
  }
  assert.equal(toTernary(42).digits, '1120')
  for (const invalid of ['', -1, '2.5', 'e', maxDecimal + 1]) assert.equal(toTernary(invalid), null)
})
