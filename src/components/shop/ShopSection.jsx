// src/components/shop/ShopSection.jsx  [MODIFIED: brand / size / type dropdowns, reads the size from the calculator]
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import ProductCard from './ProductCard.jsx'
import CartDrawer from './CartDrawer.jsx'
import FilterSelect from './FilterSelect.jsx'
import Stepper from './Stepper.jsx'
import useCart from './useCart.js'
import { brands, formatPrice, hpLabel, products, services, sizes, types } from '../../data/shop.js'

const BRAND_OPTIONS = [{ value: 'all', label: `All brands (${brands.length})` }, ...brands.map((b) => ({ value: b.name, label: b.name }))]
const SIZE_OPTIONS = [{ value: 'all', label: 'Any size' }, ...sizes.map((hp) => ({ value: String(hp), label: `${hpLabel(hp)} HP` }))]
const TYPE_OPTIONS = [{ value: 'all', label: 'All types' }, ...types.map((t) => ({ value: t.id, label: t.label }))]

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L19.5 8H6.2" />
      <circle cx="9" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </svg>
  )
}

export default function ShopSection() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const cart = useCart()
  const [brand, setBrand] = useState('all')
  const [size, setSize] = useState(state?.hp ? String(state.hp) : 'all') // the size calculator can deep-link here
  const [type, setType] = useState('all')
  const [open, setOpen] = useState(false)
  const [bump, setBump] = useState(false)

  const visible = products.filter(
    (p) => (brand === 'all' || p.brand === brand) && (size === 'all' || String(p.hp) === size) && (type === 'all' || p.type === type),
  )
  const filtered = brand !== 'all' || size !== 'all' || type !== 'all'
  const clearFilters = () => {
    setBrand('all')
    setSize('all')
    setType('all')
  }

  // Make the floating cart button pop whenever the item count changes.
  useEffect(() => {
    if (cart.count === 0) return
    setBump(true)
    const t = setTimeout(() => setBump(false), 260)
    return () => clearTimeout(t)
  }, [cart.count])

  const checkout = () => {
    const q = cart.items
    const lines = [...cart.unitLines, ...cart.serviceLines].map((l) => `- ${l.qty} x ${l.item.name} (${formatPrice(l.total)})`)
    const service = q.install
      ? 'New installation'
      : cart.unitCount > 0
        ? 'Buy a system only'
        : q.annual
          ? 'Annual care plan'
          : q.service || q['service-gas']
            ? 'One-off service'
            : 'New installation'
    navigate('/contact', {
      state: {
        service,
        message: `Order request:\n${lines.join('\n')}\nEstimated total: ${formatPrice(cart.subtotal)}`,
        // Sent to Formspree as separate fields so the admin's email is easy to read.
        order: { lines: lines.map((l) => l.replace(/^- /, '')), total: formatPrice(cart.subtotal) },
      },
    })
    setOpen(false)
  }

  return (
    <section className="section-pad">
      <div className="wrap">
        {/* ---------- units ---------- */}
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <FilterSelect id="filter-brand" label="Brand" value={brand} onChange={setBrand} options={BRAND_OPTIONS} />
          <FilterSelect id="filter-size" label="Size" value={size} onChange={setSize} options={SIZE_OPTIONS} />
          <FilterSelect id="filter-type" label="Type" value={type} onChange={setType} options={TYPE_OPTIONS} />
          {filtered && (
            <button type="button" onClick={clearFilters} className="px-2 font-semibold text-cyan-deep underline underline-offset-2">
              Clear
            </button>
          )}
        </div>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 text-[.95rem] text-muted">
          <span aria-live="polite">
            Showing {visible.length} of {products.length} units
          </span>
          <span>
            Not sure which size?{' '}
            <Link to="/sizing" className="font-semibold text-cyan-deep underline underline-offset-2">
              Try the size calculator
            </Link>
          </span>
        </div>

        {visible.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-line p-10 text-center text-muted">
            No units match those filters.{' '}
            <button type="button" className="font-semibold text-cyan-deep underline" onClick={clearFilters}>
              Clear filters
            </button>
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                qty={cart.items[p.id] || 0}
                onAdd={() => cart.add(p.id)}
                onSetQty={(q) => cart.setQty(p.id, q)}
                delay={(i % 4) * 0.08}
              />
            ))}
          </div>
        )}

        {/* ---------- services ---------- */}
        <div className="mt-[clamp(4rem,8vw,6.5rem)]">
          <SectionHead title="Add the services.">
            Installation, extras and care plans go in the same cart, so one visit covers everything.
          </SectionHead>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const qty = cart.items[s.id] || 0
              return (
                <Reveal
                  as="article"
                  key={s.id}
                  delay={(i % 3) * 0.06}
                  className="flex flex-col rounded-[24px] border border-line bg-surface p-6"
                >
                  <h3 className="text-[1.3rem]">{s.name}</h3>
                  <p className="mt-2 text-[.95rem] text-muted">{s.blurb}</p>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                    <div>
                      <span className="font-display text-[1.8rem] font-extrabold leading-none tracking-tight">{formatPrice(s.price)}</span>
                      <span className="ml-1.5 text-[.88rem] text-muted">{s.unit}</span>
                    </div>
                    {qty === 0 ? (
                      <Button variant="line" className="!px-5 !py-2.5 text-[.95rem]" onClick={() => cart.add(s.id)}>
                        Add
                      </Button>
                    ) : (
                      <Stepper qty={qty} onChange={(q) => cart.setQty(s.id, q)} label={s.name} size="sm" />
                    )}
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>

      {/* ---------- floating cart button ---------- */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open cart, ${cart.count} items`}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-ink py-3 pl-5 pr-4 font-semibold text-bg shadow-[0_18px_40px_-12px_rgba(11,37,51,.6)] transition hover:-translate-y-0.5"
        >
          <CartIcon />
          <span className="hidden whitespace-nowrap sm:inline">{cart.count > 0 ? formatPrice(cart.subtotal) : 'Cart'}</span>
          <span
            className={`grid h-7 min-w-7 place-items-center rounded-full bg-cyan px-1.5 text-[.85rem] font-bold text-navy transition-transform duration-200 ${
              bump ? 'scale-125' : 'scale-100'
            }`}
          >
            {cart.count}
          </span>
        </button>
      )}

      <CartDrawer open={open} onClose={() => setOpen(false)} cart={cart} onCheckout={checkout} />
    </section>
  )
}