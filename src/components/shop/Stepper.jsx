// src/components/shop/Stepper.jsx  [NEW]
export default function Stepper({ qty, onChange, label, size = 'md' }) {
  const dim = size === 'sm' ? 'h-8 w-8 text-lg' : 'h-10 w-10 text-xl'
  const btn = `${dim} grid place-items-center rounded-full border border-line leading-none transition hover:border-ink hover:bg-ink hover:text-bg`
  return (
    <div className="inline-flex items-center gap-2" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" className={btn} onClick={() => onChange(qty - 1)} aria-label={`Remove one ${label}`}>
        &minus;
      </button>
      <span className="min-w-[2ch] text-center font-display text-lg font-bold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button type="button" className={btn} onClick={() => onChange(qty + 1)} aria-label={`Add one ${label}`}>
        +
      </button>
    </div>
  )
}