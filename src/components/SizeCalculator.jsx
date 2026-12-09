// src/components/SizeCalculator.jsx  [MODIFIED: recommends HP sizes you sell (1.5, 2.0, 2.5, 3.5, 5.0) and links to the shop]
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SectionHead from './ui/SectionHead.jsx'
import Reveal from './ui/Reveal.jsx'
import Button from './ui/Button.jsx'
import { sunOptions } from '../data/content.js'
import { calcSizes, hpLabel } from '../data/shop.js'
import { lerp } from '../lib/climate.js'

const fillPct = (v, min, max) => `${((v - min) / (max - min)) * 100}%`

function areaNote(a) {
  if (a <= 14) return 'A good fit for a small bedroom or home office.'
  if (a <= 30) return 'A good fit for a living room or main bedroom.'
  if (a <= 50) return 'Suits an open-plan space. Two units may cool it more evenly.'
  return 'Large space. We would likely recommend ducted or several units.'
}

export default function SizeCalculator({ withHead = true }) {
  const navigate = useNavigate()
  const [area, setArea] = useState(24)
  const [people, setPeople] = useState(2)
  const [sun, setSun] = useState('average')
  const [busy, setBusy] = useState(false)

  // Rough rule of thumb: ~120 W per m², scaled by sun, plus extra for people and heat sources.
  const pick = useMemo(() => {
    const factor = sunOptions.find((s) => s.id === sun).factor
    const need = area * 0.12 * factor + Math.max(0, people - 2) * 0.15 + (busy ? 0.6 : 0)
    return calcSizes.find((s) => s.kw >= need) ?? calcSizes[calcSizes.length - 1]
  }, [area, people, sun, busy])

  // Tween the big number to the new size.
  const [shown, setShown] = useState(pick.hp)
  const shownRef = useRef(pick.hp)
  useEffect(() => {
    const from = shownRef.current
    const t0 = performance.now()
    let raf
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 500)
      const v = lerp(from, pick.hp, 1 - Math.pow(1 - k, 3))
      shownRef.current = v
      setShown(v)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [pick.hp])

  const requestQuote = () =>
    navigate('/contact', {
      state: {
        service: 'New installation',
        message: `Room about ${area} m², ${people} people. Estimated size: ${hpLabel(pick.hp)} HP (${pick.kw} kW).`,
      },
    })

  return (
    <section className="section-pad border-y border-line bg-surface">
      <div className="wrap">
        {withHead && (
          <SectionHead title="What size do you actually need?">
            Too small and it runs flat out all summer. Too big and it cycles on and off, wastes power and leaves the room
            clammy. Get a starting point here, and we&rsquo;ll confirm it at your survey.
          </SectionHead>
        )}

        <div className="grid gap-[clamp(2rem,6vw,5rem)] md:grid-cols-2">
          <Reveal>
            <div className="mb-8">
              <label htmlFor="area" className="mb-3 flex justify-between font-semibold">
                <span>Room size</span>
                <span className="font-display font-bold text-cyan-deep">{area} m²</span>
              </label>
              <input
                id="area"
                type="range"
                min="8"
                max="80"
                value={area}
                onChange={(e) => setArea(+e.target.value)}
                className="range"
                style={{ '--p': fillPct(area, 8, 80) }}
              />
            </div>

            <fieldset className="mb-8">
              <legend className="mb-3 font-semibold">How much sun does it get?</legend>
              <div className="grid grid-cols-3 gap-2 rounded-full border border-line bg-bg p-1.5">
                {sunOptions.map((o) => (
                  <label
                    key={o.id}
                    className={`cursor-pointer rounded-full px-1 py-2.5 text-center text-[.95rem] font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-cyan ${
                      sun === o.id ? 'bg-ink text-bg' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="sun"
                      value={o.id}
                      checked={sun === o.id}
                      onChange={() => setSun(o.id)}
                      className="sr-only"
                    />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mb-8">
              <label htmlFor="people" className="mb-3 flex justify-between font-semibold">
                <span>People who use the room</span>
                <span className="font-display font-bold text-cyan-deep">{people}</span>
              </label>
              <input
                id="people"
                type="range"
                min="1"
                max="10"
                value={people}
                onChange={(e) => setPeople(+e.target.value)}
                className="range"
                style={{ '--p': fillPct(people, 1, 10) }}
              />
            </div>

            <label className="flex cursor-pointer items-center gap-3 font-medium">
              <input
                type="checkbox"
                checked={busy}
                onChange={(e) => setBusy(e.target.checked)}
                className="h-[22px] w-[22px] accent-[var(--cyan-deep)]"
              />
              Includes a kitchen or lots of equipment
            </label>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-[30px] bg-panel p-9 text-on-panel"
          >
            <div className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(127,221,238,.28),transparent_65%)]" />
            <div className="relative">
              <div className="font-display text-[clamp(5rem,12vw,8rem)] font-extrabold leading-[.9] tracking-[-0.05em]">
                {shown.toFixed(1)}
                <small className="ml-1 text-[.32em] font-semibold text-cyan">HP</small>
              </div>
              <p className="mt-3 text-[1.1rem] text-panel-muted">About {pick.kw} kW ({pick.btu.toLocaleString()} BTU/h) of cooling</p>
            </div>
            <div className="relative">
              <p className="mb-3.5 text-panel-muted" aria-live="polite">{areaNote(area)}</p>
              <div className="flex flex-wrap gap-2" aria-hidden="true">
                {calcSizes.map((s) => (
                  <span
                    key={s.hp}
                    className={`rounded-full border px-3.5 py-1.5 text-[.92rem] transition-all duration-500 ${
                      s.hp === pick.hp
                        ? '-translate-y-1 scale-[1.08] border-cyan bg-cyan font-semibold text-navy'
                        : 'border-white/20 text-panel-muted'
                    }`}
                  >
                    {hpLabel(s.hp)} HP
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <Button type="button" onClick={requestQuote}>
                  Get a quote for this size
                </Button>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { state: { hp: pick.hp } })}
                  className="font-semibold text-cyan underline underline-offset-4 hover:text-white"
                >
                  See {hpLabel(pick.hp)} HP units
                </button>
              </div>
              <p className="mt-3.5 text-[.88rem] opacity-80">
                An estimate only. Insulation, glazing and ceiling height all change the answer, which is why we survey first.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}