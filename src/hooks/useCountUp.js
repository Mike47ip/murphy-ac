import { useEffect, useState } from 'react'
import usePrefersReducedMotion from './usePrefersReducedMotion'

/** Tweens from 0 to `to` once `start` becomes true. */
export default function useCountUp(to, start, duration = 1600) {
  const reduced = usePrefersReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return
    if (reduced) {
      setValue(to)
      return
    }
    let raf
    const t0 = performance.now()
    const step = (now) => {
      const k = Math.min(1, (now - t0) / duration)
      setValue(Math.round(to * (1 - Math.pow(1 - k, 4))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [start, to, duration, reduced])

  return value
}
