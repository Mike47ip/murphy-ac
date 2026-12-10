// src/components/layout/Navbar.jsx  [MODIFIED: WhatsApp icon in the header and mobile menu, hamburger now below lg]
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from '../ui/Logo.jsx'
import Button from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx'
import { navLinks, site } from '../../data/site.js'

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  // Every page opens on a dark band, so the bar stays light-on-dark until you scroll.
  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        solid
          ? 'bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] text-ink shadow-[0_1px_0_var(--line)] backdrop-blur-md'
          : 'text-white'
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-3">
        <Logo />

        <nav aria-label="Main" className="hidden gap-8 lg:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `group relative text-[.98rem] font-medium transition-opacity ${isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left bg-current transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <a href={site.phoneHref} className="hidden text-[.98rem] font-semibold xl:block">
            {site.phone}
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            title="Chat on WhatsApp"
            className="hidden h-10 w-10 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_20px_-8px_rgba(37,211,102,.8)] transition hover:-translate-y-0.5 hover:scale-105 sm:grid"
          >
            <WhatsAppIcon className="h-[22px] w-[22px]" />
          </a>
          <Button
            to="/contact"
            className={`shrink-0 whitespace-nowrap !px-4 !py-2 text-[.875rem] max-[359px]:hidden sm:!px-5 sm:!py-2.5 sm:text-[.95rem] ${solid ? '!bg-ink !text-bg !shadow-none' : ''}`}
          >
            Free quote
          </Button>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="wrap grid gap-1 pb-6 lg:hidden">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-xl px-3 py-3 font-display text-2xl font-bold ${isActive ? 'bg-line' : ''}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a href={site.phoneHref} className="px-3 py-3 font-semibold">
            Call {site.phone}
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-3 py-3 font-semibold sm:hidden"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25D366] text-white">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </span>
            Chat on WhatsApp
          </a>
          <Button to="/contact" className="mt-2 whitespace-nowrap min-[360px]:hidden">
            Free quote
          </Button>
        </nav>
      )}
    </header>
  )
}