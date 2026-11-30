import { useEffect, useState } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import { quotes } from '../data/content.js'

export default function Testimonials() {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  // Rotate every 6s. Changing `index` (by hand or by timer) restarts the clock.
  useEffect(() => {
    if (reduced || paused) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % quotes.length), 6000)
    return () => clearTimeout(id)
  }, [index, paused, reduced])

  return (
    <section
      className={`py-[clamp(5rem,10vw,8rem)] ${paused ? 'paused' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wrap">
        <div className="grid max-w-[60rem]" aria-live="polite">
          {quotes.map((q, i) => (
            <figure
              key={q.who}
              aria-hidden={i !== index}
              className={`transition duration-700 [grid-area:1/1] ${
                i === index ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3.5 opacity-0'
              }`}
            >
              <blockquote className="font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.025em]">
                &ldquo;{q.text}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-muted">
                <b className="font-semibold text-ink">{q.who}</b> {q.role}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex gap-2.5">
          {quotes.map((q, i) => (
            <button
              key={q.who}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className="relative h-1.5 w-11 overflow-hidden rounded-full bg-line"
            >
              {i === index && !reduced && <span key={index} className="fill-bar absolute inset-0 bg-cyan-deep" />}
              {i === index && reduced && <span className="absolute inset-0 bg-cyan-deep" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
