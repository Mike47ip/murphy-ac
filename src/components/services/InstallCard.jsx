import Reveal from '../ui/Reveal.jsx'
import { installChecks } from '../../data/content.js'

export default function InstallCard() {
  return (
    <Reveal as="article" delay={0.1} className="rounded-[30px] bg-cyan p-9 text-navy md:col-span-5">
      {(visible) => (
        <>
          <h3 className="mb-3 text-[clamp(1.7rem,3vw,2.3rem)]">Installed by our own engineers</h3>
          <p className="max-w-[30rem] text-[#17475A]">
            No sub-contractors and no surprises on the day. Every job finishes with a full commissioning check.
          </p>
          <ul className="mt-7 grid gap-3.5">
            {installChecks.map((text, i) => {
              const delay = `${0.3 + i * 0.4}s`
              return (
                <li key={text} className="flex items-start gap-3.5 font-medium">
                  <span
                    className="grid h-7 w-7 flex-none place-items-center rounded-full transition-colors duration-500"
                    style={{ background: visible ? '#0B2533' : 'rgba(11,37,51,.12)', transitionDelay: delay }}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                      <path
                        d="M3 8.5l3.2 3.2L13 4.5"
                        stroke={visible ? '#7FDDEE' : '#0B2533'}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{
                          strokeDasharray: 24,
                          strokeDashoffset: visible ? 0 : 24,
                          transition: 'stroke-dashoffset .6s ease',
                          transitionDelay: delay,
                        }}
                      />
                    </svg>
                  </span>
                  {text}
                </li>
              )
            })}
          </ul>
        </>
      )}
    </Reveal>
  )
}
