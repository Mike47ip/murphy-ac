// src/components/ui/Logo.jsx  [MODIFIED: no text wrapping, smaller logo on phones]
import { Link } from 'react-router-dom'
import { site } from '../../data/site.js'

export function LogoMark({ className = 'h-7 w-7 sm:h-8 sm:w-8' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="2" />
      <path d="M6 12c4-3 7 3 11 0s6-2 9 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M6 17.5c4-3 7 3 11 0s6-2 9 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity=".7" />
      <path d="M6 23c4-3 7 3 11 0s6-2 9 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity=".4" />
    </svg>
  )
}

export default function Logo({ className = '' }) {
  return (
    <Link
      to="/"
      aria-label={`${site.name} home`}
      className={`flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-[1.1rem] font-extrabold tracking-tight sm:gap-2.5 sm:text-[1.3rem] ${className}`}
    >
      <LogoMark />
      {site.name}
    </Link>
  )
}