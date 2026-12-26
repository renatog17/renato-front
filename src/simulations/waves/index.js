export function sampleWaves(low, high, count = 480) {
  // Uniform samples over a one-second interval, including both endpoints.
  return Array.from({ length: count + 1 }, (_, i) => {
    const time = i / count
    const a = Math.sin(2 * Math.PI * low * time)
    const b = 0.6 * Math.sin(2 * Math.PI * high * time)
    return { time, a, b, sum: a + b }
  })
}
