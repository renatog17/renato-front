export const operations = ['ADD', 'SUB', 'AND', 'OR', 'XOR']
export const binary = (value) => value.toString(2).padStart(8, '0')
export const hex = (value) => '0x' + value.toString(16).padStart(2, '0').toUpperCase()

export function calculate(operation, a, b) {
  const results = { ADD: a + b, SUB: a - b, AND: a & b, OR: a | b, XOR: a ^ b }
  if (!operations.includes(operation)) throw new RangeError('Invalid operation')
  const raw = results[operation]
  const value = raw & 255
  return { value, zero: value === 0, carry: raw > 255 || raw < 0 }
}
