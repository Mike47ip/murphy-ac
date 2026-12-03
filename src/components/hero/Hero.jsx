import { useEffect, useRef, useState } from 'react'
import FlowCanvas from './FlowCanvas.jsx'
import ThermostatDial from './ThermostatDial.jsx'
import Button from '../ui/Button.jsx'
import CheckIcon from '../ui/CheckIcon.jsx'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js'
import { TEMP_MAX, TEMP_MIN, bgOf, clamp, easeInOutCubic, lerp, rgb } from '../../lib/climate.js'

const PROOF = ['Fully insured engineers', 'Fixed-price quotes', 'Workmanship guarantee']
const LINES = ['Cool air,', 'installed', 'properly.']

export default function Hero() {
  const reduced = usePrefersReducedMotion()
  const [temp, setTemp] = useState(reduced ? 22 : TEMP_MAX)
  const [touched, setTouched] = useState(false)
  const touchedRef = useRef(false)

  // The one orchestrated moment: the room cools itself from 32° to 22° unless the visitor grabs the dial first.
  useEffect(() => {
    if (reduced) return
    const t0 = performance.now() + 1100
    const dur = 4200
    let raf
    const run = (now) => {
      if (touchedRef.current) return
      const k = clamp((now - t0) / dur, 0, 1)
      setTemp(lerp(TEMP_MAX, 22, easeInOutCubic(k)))
      if (k < 1) raf = requestAnimationFrame(run)
    }
    raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [reduced])

  const handleUserChange = (v) => {
    touchedRef.current = true
    setTouched(true)
    setTemp(clamp(v, TEMP_MIN, TEMP_MAX))
  }

  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-[70px] pt-[110px] text-white"
      style={{ background: rgb(bgOf(temp)) }}
    >
      <FlowCanvas temp={temp} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-black/20" />

      <div className="wrap relative z-10 grid items-center gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(300px,.85fr)]">
        <div>
          <h1 className="text-[clamp(3.2rem,8.2vw,7rem)] font-extrabold leading-[.94] tracking-[-0.04em]">
            {LINES.map((line, i) => (
              <span key={line} className="-mb-[.1em] block overflow-hidden pb-[.1em]">
                <span className="rise" style={{ '--i': i }}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="fade-up mt-7 max-w-[34rem] text-[1.2rem] text-white/80" style={{ '--d': '.9s' }}>
            DeMurphy AC sells, installs and services air conditioning for homes and businesses. The same crew handles your
            survey, your install and your yearly service.
          </p>
          <div className="fade-up mt-9 flex flex-wrap gap-3.5" style={{ '--d': '1.1s' }}>
            <Button to="/contact">Book a free survey</Button>
            <Button to="/sizing" variant="ghost">
              Find the right size
            </Button>
          </div>
          <ul className="fade-up mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[.95rem] text-white/70" style={{ '--d': '1.3s' }}>
            {PROOF.map((p) => (
              <li key={p} className="inline-flex items-center gap-2">
                <CheckIcon className="h-[18px] w-[18px] text-cyan" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <ThermostatDial temp={temp} onChange={handleUserChange} touched={touched} />
      </div>
    </section>
  )
}
