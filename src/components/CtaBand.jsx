import Button from './ui/Button.jsx'
import Reveal from './ui/Reveal.jsx'
import { site } from '../data/site.js'

export default function CtaBand() {
  return (
    <section className="pb-[clamp(5rem,10vw,8rem)]">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-center justify-between gap-8 rounded-[34px] bg-cyan p-[clamp(2rem,5vw,3.5rem)] text-navy">
          <h2 className="max-w-xl text-[clamp(2rem,4.6vw,3.4rem)]">Ready for a cooler room?</h2>
          <div className="flex flex-wrap items-center gap-5">
            <a href={site.phoneHref} className="font-display text-2xl font-bold hover:underline">
              {site.phone}
            </a>
            <Button to="/contact" variant="dark">
              Book a free survey
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
