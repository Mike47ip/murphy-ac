import { useRef } from 'react'
import { TEMP_MAX, TEMP_MIN, clamp, fxOf, heatOf, stateLabel } from '../../lib/climate.js'

const CX = 130
const CY = 130
const R = 104
const START = 135 // degrees, bottom-left
const SWEEP = 270

const pt = (a, r = R) => [CX + r * Math.cos((a * Math.PI) / 180), CY + r * Math.sin((a * Math.PI) / 180)]
const arc = (a1, a2, r = R) => {
  const [x1, y1] = pt(a1, r)
  const [x2, y2] = pt(a2, r)
  return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`
}

const TICKS = Array.from({ length: 33 }, (_, i) => {
  const a = START + (i / 32) * SWEEP
  const [x1, y1] = pt(a, i % 4 === 0 ? 120 : 122)
  const [x2, y2] = pt(a, 128)
  return { x1, y1, x2, y2 }
})

/**
 * Circular thermostat. Fully controlled: `temp` in, `onChange(newTemp)` out.
 * Works with pointer drag, the +/- buttons, and arrow keys.
 */
export default function ThermostatDial({ temp, onChange, touched }) {
  const wrapRef = useRef(null)
  const dragging = useRef(false)

  const heat = heatOf(temp)
  const angle = START + heat * SWEEP
  const [kx, ky] = pt(angle)
  const fx = `rgb(${fxOf(temp).join(',')})`
  const lit = Math.round(heat * 32)
  const rounded = Math.round(temp)

  const fromPointer = (e) => {
    const r = wrapRef.current.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    let ang = (Math.atan2(dy, dx) * 180) / Math.PI
    if (ang < 0) ang += 360
    let rel = (ang - START + 360) % 360
    if (rel > SWEEP) rel = rel > SWEEP + (360 - SWEEP) / 2 ? 0 : SWEEP // snap the dead zone to the nearest end
    onChange(TEMP_MIN + (rel / SWEEP) * (TEMP_MAX - TEMP_MIN))
  }

  const nudge = (d) => onChange(clamp(Math.round(temp) + d, TEMP_MIN, TEMP_MAX))

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') (e.preventDefault(), nudge(1))
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') (e.preventDefault(), nudge(-1))
  }

  return (
    <div className="fade-up w-full max-w-[400px] justify-self-end rounded-[36px] border border-white/15 bg-white/[0.07] p-6 pb-5 backdrop-blur-md max-md:justify-self-start max-md:max-w-[360px]" style={{ '--d': '.7s' }}>
      <div
        ref={wrapRef}
        role="slider"
        tabIndex={0}
        aria-label="Room temperature"
        aria-valuemin={TEMP_MIN}
        aria-valuemax={TEMP_MAX}
        aria-valuenow={rounded}
        aria-valuetext={`${rounded} degrees, ${stateLabel(temp)}`}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          dragging.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          fromPointer(e)
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        className="relative aspect-square cursor-grab touch-none select-none active:cursor-grabbing"
      >
        <svg viewBox="0 0 260 260" aria-hidden="true" className="block h-full w-full overflow-visible">
          {TICKS.map((t, i) => (
            <line
              key={i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              strokeWidth="2"
              strokeLinecap="round"
              stroke={i <= lit ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.2)'}
            />
          ))}
          <path d={arc(START, START + SWEEP)} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="12" strokeLinecap="round" />
          {heat > 0.004 && <path d={arc(START, angle)} fill="none" stroke={fx} strokeWidth="12" strokeLinecap="round" />}
          <g transform={`translate(${kx} ${ky})`} style={{ filter: 'drop-shadow(0 4px 10px rgba(0,0,0,.4))' }}>
            <circle r="17" fill="#fff" />
            <circle r="7" fill={fx} />
          </g>
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="font-display text-[clamp(4.2rem,9vw,5.6rem)] font-extrabold leading-none tracking-[-0.05em]">
            {rounded}
            <sup className="relative top-[.35em] ml-[.08em] align-top text-[.38em] font-semibold opacity-80">°C</sup>
          </div>
          <div className="mt-1 min-h-[1.6em] text-[1.05rem] font-semibold">{stateLabel(temp)}</div>
        </div>
      </div>

      <div className="mt-3.5 flex justify-center gap-3">
        {[
          ['Cooler', '\u2212', -1],
          ['Warmer', '+', 1],
        ].map(([label, glyph, d]) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            onClick={() => nudge(d)}
            className="h-11 w-11 rounded-full border border-white/25 text-[1.4rem] leading-none text-white transition hover:scale-105 hover:bg-white/15"
          >
            {glyph}
          </button>
        ))}
      </div>
      <p className={`mt-3 text-center text-[.85rem] text-white/60 transition-opacity duration-500 ${touched ? 'opacity-0' : ''}`}>
        Drag the dial to change the room
      </p>
    </div>
  )
}
