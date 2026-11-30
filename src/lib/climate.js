// Shared helpers for the hero "room temperature" interaction.
export const TEMP_MIN = 16
export const TEMP_MAX = 32

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const easeInOutCubic = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2)

const COOL_BG = [8, 36, 52]
const HOT_BG = [64, 24, 20]
const COOL_FX = [127, 221, 238]
const HOT_FX = [255, 125, 85]

const mix = (a, b, t) => a.map((v, i) => Math.round(lerp(v, b[i], t)))

/** 0 = coldest, 1 = hottest */
export const heatOf = (temp) => (clamp(temp, TEMP_MIN, TEMP_MAX) - TEMP_MIN) / (TEMP_MAX - TEMP_MIN)
export const bgOf = (temp) => mix(COOL_BG, HOT_BG, heatOf(temp))
export const fxOf = (temp) => mix(COOL_FX, HOT_FX, heatOf(temp))
export const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`

export function stateLabel(t) {
  if (t >= 29) return 'Too hot to think'
  if (t >= 26) return 'Warm and heavy'
  if (t >= 23) return 'Comfortable'
  if (t >= 20) return 'Crisp and fresh'
  return 'Properly chilly'
}
