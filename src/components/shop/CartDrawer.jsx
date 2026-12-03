// src/components/shop/CartDrawer.jsx  [NEW]
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import Stepper from './Stepper.jsx'
import { catalog, formatPrice } from '../../data/shop.js'

function Line({ line, onSetQty }) {
  const { item, qty, total } = line
  return (
    <li className="flex gap-3 border-b border-line py-4 last:border-0">
      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug">{item.name}</p>
        <p className="text-[.9rem] text-muted">
          {formatPrice(item.price)}
          {item.unit ? ` ${item.unit}` : ''}
        </p>
        <div className="mt-2.5">
          <Stepper qty={qty} onChange={(q) => onSetQty(item.id, q)} label={item.name} size="sm" />
        </div>
      </div>
      <div className="flex flex-col items-end justify-between">
        <span className="font-display text-lg font-bold">{formatPrice(total)}</span>
        <button
          type="button"
          onClick={() => onSetQty(item.id, 0)}
          aria-label={`Remove ${item.name}`}
          className="text-[.85rem] text-muted underline-offset-2 hover:text-heat hover:underline"
        >
          Remove
        </button>
      </div>
    </li>
  )
}

export default function CartDrawer({ open, onClose, cart, onCheckout }) {
  const closeRef = useRef(null)
  const { unitLines, serviceLines, unitCount, installQty, subtotal, count, setQty, clear } = cart
  const missingInstalls = Math.max(0, unitCount - installQty)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-navy/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        aria-hidden={!open}
        className={`fixed right-0 top-0 z-[70] flex h-full w-[min(440px,100vw)] flex-col bg-bg text-ink shadow-2xl transition-[transform,visibility] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
          open ? 'visible translate-x-0' : 'invisible translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="text-[1.6rem]">
            Your cart <span className="text-muted">({count})</span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-line"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6">
          {count === 0 ? (
            <div className="grid h-full place-items-center py-16 text-center">
              <div>
                <p className="font-display text-2xl font-bold">Nothing here yet</p>
                <p className="mx-auto mt-2 max-w-[18rem] text-muted">
                  Pick a NASCO or Midea unit, then add installation and care.
                </p>
                <Button variant="dark" className="mt-6" onClick={onClose}>
                  Browse units
                </Button>
                <p className="mt-5 text-[.95rem]">
                  Not sure which size?{' '}
                  <Link to="/sizing" onClick={onClose} className="font-semibold text-cyan-deep underline">
                    Use the size calculator
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <>
              {unitLines.length > 0 && (
                <section className="pt-5">
                  <h3 className="mb-1 text-[.85rem] font-semibold uppercase tracking-widest text-muted">Air conditioners</h3>
                  <ul>
                    {unitLines.map((l) => (
                      <Line key={l.item.id} line={l} onSetQty={setQty} />
                    ))}
                  </ul>
                </section>
              )}

              {missingInstalls > 0 && (
                <div className="my-3 rounded-2xl bg-cyan p-4 text-navy">
                  <p className="font-semibold">
                    {missingInstalls === unitCount
                      ? `Want ${unitCount === 1 ? 'it' : 'them'} fitted?`
                      : `${missingInstalls} ${missingInstalls === 1 ? 'unit has' : 'units have'} no installation.`}
                  </p>
                  <p className="text-[.92rem] text-[#17475A]">
                    Our engineers install and commission every unit.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQty('install', unitCount)}
                    className="mt-2.5 rounded-full bg-navy px-4 py-2 text-[.92rem] font-semibold text-white transition hover:-translate-y-0.5"
                  >
                    Add installation for {unitCount === 1 ? 'this unit' : `all ${unitCount}`} ({formatPrice(catalog.install.price * missingInstalls)})
                  </button>
                </div>
              )}

              {serviceLines.length > 0 && (
                <section className="pt-4">
                  <h3 className="mb-1 text-[.85rem] font-semibold uppercase tracking-widest text-muted">Services</h3>
                  <ul>
                    {serviceLines.map((l) => (
                      <Line key={l.item.id} line={l} onSetQty={setQty} />
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}
        </div>

        {count > 0 && (
          <footer className="border-t border-line bg-surface px-6 py-5">
            <div className="mb-1 flex items-baseline justify-between">
              <span className="font-semibold">Estimated total</span>
              <span className="font-display text-[2rem] font-extrabold tracking-tight">{formatPrice(subtotal)}</span>
            </div>
            <p className="mb-4 text-[.88rem] text-muted">
              No payment is taken here. We confirm the final price at your free survey.
            </p>
            <Button variant="dark" className="w-full" onClick={onCheckout}>
              Send order request
            </Button>
            <button type="button" onClick={clear} className="mt-3 w-full text-center text-[.92rem] text-muted underline-offset-2 hover:text-heat hover:underline">
              Clear cart
            </button>
          </footer>
        )}
      </aside>
    </>
  )
}