import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal.jsx'

export default function SalesCard() {
  return (
    <Reveal
      as="article"
      className="flex min-h-[520px] flex-col rounded-[30px] bg-panel p-9 text-on-panel max-md:min-h-0 md:col-span-7"
    >
      {(visible) => (
        <>
          <h3 className="mb-3 text-[clamp(1.7rem,3vw,2.3rem)]">New systems, sized to the room</h3>
          <p className="max-w-[30rem] text-panel-muted">
            Wall splits, multi-room, ducted and commercial units. We recommend by room size, sun and how you live, so you
            don&rsquo;t pay for capacity you won&rsquo;t use.
          </p>
          <Link to="/sizing" className="mt-5 inline-flex items-center gap-2 font-semibold text-cyan hover:underline">
            Size a system in 30 seconds
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <div aria-hidden="true" className="mt-auto w-full max-w-[470px] self-center pt-6">
            <svg viewBox="0 0 420 270" className="block h-auto w-full overflow-visible">
              <rect x="30" y="20" width="360" height="96" rx="22" fill="var(--unit)" />
              <rect x="52" y="44" width="150" height="8" rx="4" fill="#CFE3EA" />
              <rect x="326" y="40" width="46" height="22" rx="6" fill="#0B2533" />
              <text x="349" y="56" textAnchor="middle" fontSize="13" fontWeight="600" fill="#7FDDEE">22°C</text>
              <rect x="50" y="92" width="320" height="10" rx="5" fill="#B7D2DC" />
              <rect
                x="54"
                y="98"
                width="312"
                height="4"
                rx="2"
                fill="#7FA9B8"
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: '50% 0',
                  transform: visible ? 'scaleY(2.6)' : 'scaleY(1)',
                  transition: 'transform 1.6s cubic-bezier(.3,.9,.3,1) .4s',
                }}
              />
              <g style={{ opacity: visible ? 0.85 : 0, transition: 'opacity 1s 1s' }}>
                <path className="airline" d="M90 120c-16 40 18 70-2 140" />
                <path className="airline" d="M150 120c-14 44 20 76 0 144" />
                <path className="airline" d="M210 120c-18 40 18 76-2 148" />
                <path className="airline" d="M270 120c-14 42 20 72 0 140" />
                <path className="airline" d="M330 120c-18 38 16 70-2 136" />
              </g>
            </svg>
          </div>
        </>
      )}
    </Reveal>
  )
}
