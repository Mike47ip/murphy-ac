import { Link } from 'react-router-dom'

const base =
  'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 font-semibold transition duration-300 hover:-translate-y-0.5'

const variants = {
  primary: 'btn-shine bg-cyan text-navy shadow-[0_10px_30px_-10px_rgba(127,221,238,.7)]',
  ghost: 'text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.4)] hover:shadow-[inset_0_0_0_1.5px_#fff]',
  dark: 'bg-ink text-bg',
  line: 'shadow-[inset_0_0_0_1.5px_var(--ink)] hover:bg-ink hover:text-bg',
}

/** Renders a router Link when `to` is set, an <a> when `href` is set, otherwise a <button>. */
export default function Button({ variant = 'primary', to, href, className = '', children, ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>
  if (href) return <a href={href} className={cls} {...props}>{children}</a>
  return <button className={cls} {...props}>{children}</button>
}
