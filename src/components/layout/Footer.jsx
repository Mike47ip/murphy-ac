import { Link } from 'react-router-dom'
import Logo from '../ui/Logo.jsx'
import { navLinks, site } from '../../data/site.js'

export default function Footer() {
  return (
    <footer className="border-t border-line py-12 text-[.95rem] text-muted">
      <div className="wrap flex flex-wrap items-center justify-between gap-5">
        <Logo className="!text-[1.15rem] text-ink" />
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
