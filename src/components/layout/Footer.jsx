// src/components/layout/Footer.jsx  [MODIFIED: location, directions link and WhatsApp button]
import { Link } from 'react-router-dom'
import Logo from '../ui/Logo.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { navLinks, site } from '../../data/site.js'

const heading = 'mb-3 text-[.8rem] font-semibold uppercase tracking-widest text-ink'

export default function Footer() {
  return (
    <footer className="border-t border-line pb-8 pt-14 text-[.95rem] text-muted">
      <div className="wrap grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo className="!text-[1.25rem] text-ink" />
          <p className="mt-4 max-w-xs">Air conditioner sales, installation and servicing in Kumasi.</p>
        </div>

        <div>
          <h3 className={heading}>Visit us</h3>
          <address className="not-italic">{site.address}</address>
          <a
            href={site.mapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-semibold text-cyan-deep underline underline-offset-2"
          >
            Get directions
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 15L15 5M7 5h8v8" />
            </svg>
          </a>
        </div>

        <div>
          <h3 className={heading}>Chat with us</h3>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#25D366] py-2.5 pl-3 pr-5 font-semibold text-white shadow-[0_10px_24px_-10px_rgba(37,211,102,.8)] transition hover:-translate-y-0.5"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20">
              <WhatsAppIcon className="h-5 w-5" />
            </span>
            {site.whatsappDisplay}
          </a>
          <p className="mt-3">
            Or call{' '}
            <a href={site.phoneHref} className="font-semibold text-ink hover:underline">
              {site.phone}
            </a>
          </p>
        </div>
      </div>

      <div className="wrap mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <nav aria-label="Footer" className="flex flex-wrap gap-6">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="hover:text-ink hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <span>
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
      </div>
    </footer>
  )
}