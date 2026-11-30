import SectionHead from './ui/SectionHead.jsx'
import Reveal from './ui/Reveal.jsx'
import Button from './ui/Button.jsx'
import CheckIcon from './ui/CheckIcon.jsx'
import { plans } from '../data/content.js'

export default function PlansSection({ withHead = true }) {
  return (
    <section className="pb-[clamp(5rem,10vw,8.5rem)] pt-[clamp(2rem,4vw,3rem)]">
      <div className="wrap">
        {withHead && (
          <SectionHead title="Care plans, priced per system.">
            Choose a single visit, or let us look after it every year. Prices are for one indoor unit.
          </SectionHead>
        )}
        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal
              as="article"
              key={p.name}
              delay={i * 0.1}
              className={`relative flex flex-col rounded-[28px] p-9 ${
                p.featured
                  ? 'bg-panel text-on-panel shadow-[0_30px_60px_-30px_rgba(11,37,51,.55)] md:-translate-y-4'
                  : 'border border-line bg-surface'
              }`}
            >
              {p.featured && (
                <span className="absolute right-5 top-5 rounded-full bg-cyan px-3 py-1 text-[.85rem] font-semibold text-navy">
                  Most popular
                </span>
              )}
              <h3 className="text-[1.6rem]">{p.name}</h3>
              <div className="mb-1 mt-4 font-display text-[3.4rem] font-extrabold leading-none tracking-[-0.04em]">
                {p.price}
                {p.period && (
                  <small className={`ml-1 font-sans text-base font-medium tracking-normal ${p.featured ? 'text-panel-muted' : 'text-muted'}`}>
                    {p.period}
                  </small>
                )}
              </div>
              <p className={`mb-6 ${p.featured ? 'text-panel-muted' : 'text-muted'}`}>{p.blurb}</p>
              <ul className="mb-8 grid gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckIcon className={`mt-1 h-5 w-5 flex-none ${p.featured ? 'text-cyan' : 'text-cyan-deep'}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                to="/contact"
                state={{ service: p.service }}
                variant={p.featured ? 'primary' : 'line'}
                className="mt-auto"
              >
                {p.cta}
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
