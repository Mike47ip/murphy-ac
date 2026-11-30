import { useEffect, useRef, useState } from 'react'
import Reveal from './ui/Reveal.jsx'
import { steps } from '../data/content.js'

export default function ProcessTimeline() {
  const listRef = useRef(null)
  const stepRefs = useRef([])
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const update = () => {
      const list = listRef.current
      if (!list) return
      const mark = window.innerHeight * 0.55
      const r = list.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (mark - r.top) / r.height))
      const on = stepRefs.current.filter((s) => s && s.getBoundingClientRect().top < mark).length
      setProgress(p)
      setActive(on)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <section className="section-pad">
      <div className="wrap grid items-start gap-[clamp(2rem,6vw,5rem)] md:grid-cols-[.8fr_1.2fr]">
        <Reveal className="md:sticky md:top-[110px]">
          <h2 className="text-[clamp(2.3rem,5.4vw,4.1rem)]">From first call to first cool breath.</h2>
          <p className="mt-4 max-w-xl text-[1.15rem] text-muted">Five steps, no jargon, and you know the price before anything starts.</p>
        </Reveal>

        <ol ref={listRef} className="relative pl-[3.4rem]">
          <div className="absolute bottom-2 left-[15px] top-2 w-[3px] rounded bg-line" aria-hidden="true">
            <div
              className="w-full rounded bg-gradient-to-b from-cyan-deep to-cyan"
              style={{ height: `${progress * 100}%` }}
            />
          </div>
          {steps.map((s, i) => {
            const on = i < active
            return (
              <li
                key={s.title}
                ref={(el) => (stepRefs.current[i] = el)}
                className={`relative pb-12 transition-opacity duration-500 last:pb-0 ${on ? 'opacity-100' : 'opacity-45'}`}
              >
                <span
                  className={`absolute -left-[3.4rem] top-0.5 grid h-[34px] w-[34px] place-items-center rounded-full border-[3px] font-display text-[.9rem] font-bold transition-all duration-500 ${
                    on ? 'scale-110 border-cyan-deep bg-cyan-deep text-bg' : 'border-line bg-bg'
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="mb-2 text-[1.7rem]">{s.title}</h3>
                <p className="max-w-lg text-muted">{s.text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
