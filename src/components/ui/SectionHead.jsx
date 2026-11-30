import Reveal from './Reveal.jsx'

export default function SectionHead({ title, children, className = '' }) {
  return (
    <Reveal className={`mb-12 max-w-3xl ${className}`}>
      <h2 className="text-[clamp(2.3rem,5.4vw,4.1rem)]">{title}</h2>
      {children && <p className="mt-4 max-w-xl text-[1.15rem] text-muted">{children}</p>}
    </Reveal>
  )
}
