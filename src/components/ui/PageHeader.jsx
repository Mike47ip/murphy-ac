export default function PageHeader({ title, children }) {
  return (
    <header className="bg-panel pb-16 pt-36 text-on-panel">
      <div className="wrap">
        <h1 className="max-w-3xl text-[clamp(2.8rem,7vw,5.5rem)] font-extrabold leading-[0.96] tracking-[-0.04em]">
          {title}
        </h1>
        {children && <p className="mt-6 max-w-xl text-[1.2rem] text-panel-muted">{children}</p>}
      </div>
    </header>
  )
}
