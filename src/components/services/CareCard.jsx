import Reveal from '../ui/Reveal.jsx'
import { careItems } from '../../data/content.js'

function Fan() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="group w-[min(300px,70%)] cursor-pointer">
      <circle cx="100" cy="100" r="92" fill="none" stroke="var(--line)" strokeWidth="6" />
      <g
        className="animate-spin-slow hover:[animation-duration:1.1s]"
        style={{ transformOrigin: '100px 100px' }}
      >
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="100"
            cy="52"
            rx="17"
            ry="38"
            fill="var(--cyan-deep)"
            opacity=".9"
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="13" fill="var(--ink)" />
    </svg>
  )
}

export default function CareCard() {
  return (
    <Reveal
      as="article"
      className="grid items-center gap-8 rounded-[30px] border border-line bg-surface p-9 md:col-span-12 md:grid-cols-[1.1fr_1fr]"
    >
      <div>
        <h3 className="mb-3 text-[clamp(1.7rem,3vw,2.3rem)]">Maintenance that stops breakdowns in July</h3>
        <p className="max-w-[30rem]">
          A unit that&rsquo;s cleaned and checked once a year runs cooler, costs less to run and lasts longer. We remind you,
          book it, and do it in under an hour.
        </p>
        <ul className="mt-6 grid gap-3 text-muted">
          {careItems.map((item) => (
            <li key={item} className="relative pl-7 before:absolute before:left-0 before:top-[.7em] before:h-0.5 before:w-3 before:bg-cyan-deep">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid place-items-center">
        <Fan />
      </div>
    </Reveal>
  )
}
