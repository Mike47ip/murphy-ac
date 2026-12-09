// src/components/shop/ProductCard.jsx  [MODIFIED: shows the unit type under the name, HP shown as 1.5 / 2.0]
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import CheckIcon from '../ui/CheckIcon.jsx'
import Stepper from './Stepper.jsx'
import ProductArt from './ProductArt.jsx'
import { formatPrice, hpLabel } from '../../data/shop.js'

export default function ProductCard({ product, qty, onAdd, onSetQty, delay = 0 }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="group flex flex-col overflow-hidden rounded-[28px] border border-line bg-surface"
    >
      <div className="relative aspect-[16/11] bg-[color-mix(in_srgb,var(--cyan-deep)_12%,var(--bg))]">
        <span className="absolute left-4 top-4 z-10 rounded-full bg-ink px-3 py-1 text-[.8rem] font-semibold tracking-wide text-bg">
          {product.brand}
        </span>
        <span className="absolute right-4 top-4 z-10 rounded-full bg-cyan px-3 py-1 text-[.8rem] font-semibold text-navy">
          {hpLabel(product.hp)} HP
        </span>
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
          <ProductArt product={product} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[1.35rem] leading-tight">{product.name}</h3>
        <p className="mt-1 text-[.9rem] font-semibold text-cyan-deep">{product.typeLabel}</p>
        <ul className="mt-4 grid gap-2 text-[.95rem] text-muted">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <CheckIcon className="mt-0.5 h-[18px] w-[18px] flex-none text-cyan-deep" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="mb-4 flex items-baseline gap-2">
            <span className="font-display text-[2.2rem] font-extrabold leading-none tracking-tight">
              {formatPrice(product.price)}
            </span>
            <span className="text-[.9rem] text-muted">unit only</span>
          </div>
          {qty === 0 ? (
            <Button variant="dark" className="w-full" onClick={onAdd}>
              Add to cart
            </Button>
          ) : (
            <div className="flex items-center justify-between rounded-full border border-cyan-deep px-2 py-1.5">
              <span className="pl-3 text-[.9rem] font-semibold text-cyan-deep">In your cart</span>
              <Stepper qty={qty} onChange={onSetQty} label={product.name} size="sm" />
            </div>
          )}
        </div>
      </div>
    </Reveal>
  )
}