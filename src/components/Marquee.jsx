import { marqueeWords } from '../data/content.js'

function Flake() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-[18px] w-[18px] text-cyan">
      <path d="M10 2v16M3 6l14 8M17 6L3 14" />
    </svg>
  )
}

export default function Marquee() {
  const run = (
    <span className="inline-flex items-center gap-9 pr-9 font-display text-xl font-medium tracking-tight">
      {marqueeWords.map((w) => (
        <span key={w} className="inline-flex items-center gap-9">
          {w}
          <Flake />
        </span>
      ))}
    </span>
  )
  return (
    <div aria-hidden="true" className="group overflow-hidden bg-panel py-[1.15rem] text-on-panel">
      <div className="flex w-max animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
        {run}
        {run}
      </div>
    </div>
  )
}
