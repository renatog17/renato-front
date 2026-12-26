export const maxDecimal = 65535

export function toTernary(input) {
  if (!/^\d+$/.test(String(input))) return null
  const value = Number(input)
  if (value > maxDecimal) return null
  const digits = value.toString(3)
  const terms = Array.from(digits, (digit, i) => ({
    digit: Number(digit),
    power: digits.length - 1 - i,
  })).filter((term) => !value || term.digit !== 0)
  return { value, digits, terms }
}
