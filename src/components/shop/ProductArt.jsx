// src/components/shop/ProductArt.jsx  [MODIFIED: black mirror and floor-standing illustrations]
import { hpLabel } from '../../data/shop.js'

const flow = (key, d) => <path key={key} className="airline" d={d} style={{ transition: 'none' }} />

function Outdoor({ accent }) {
  return (
    <>
      <rect x="214" y="132" width="86" height="64" rx="8" fill="#E8F1F4" stroke="#C7DBE3" strokeWidth="2" />
      <circle cx="257" cy="164" r="22" fill="none" stroke="#B7D2DC" strokeWidth="3" />
      <g style={{ transformOrigin: '257px 164px' }} className="animate-spin-slow">
        {[0, 120, 240].map((d) => (
          <ellipse key={d} cx="257" cy="153" rx="5" ry="11" fill={accent} opacity=".85" transform={`rotate(${d} 257 164)`} />
        ))}
      </g>
      <circle cx="257" cy="164" r="3.5" fill="#0B2533" />
      <rect x="226" y="196" width="10" height="6" rx="2" fill="#9BB4BF" />
      <rect x="278" y="196" width="10" height="6" rx="2" fill="#9BB4BF" />
    </>
  )
}

function WallUnit({ product }) {
  const dark = product.type === 'black'
  const wide = product.hp >= 2
  const w = wide ? 276 : 244
  const x = (320 - w) / 2
  const c = dark
    ? { face: '#141E26', edge: '#2B3A45', bar: '#27343F', vent: '#0B1319', louver: '#3C4C58', brand: '#E8F5FA', badge: '#7FDDEE', badgeText: '#0B2533' }
    : { face: '#F5FAFC', edge: '#C7DBE3', bar: '#D8E8EE', vent: '#B7D2DC', louver: '#8FB2C0', brand: product.accent, badge: '#0B2533', badgeText: '#7FDDEE' }

  return (
    <>
      <rect x={x} y="22" width={w} height="78" rx="18" fill={c.face} stroke={c.edge} strokeWidth="2" />
      <rect x={x + 18} y="40" width={wide ? 120 : 96} height="6" rx="3" fill={c.bar} />
      <text x={x + 18} y="72" fontSize="17" fontWeight="800" fill={c.brand} fontFamily="sans-serif" letterSpacing="1">
        {product.brand.toUpperCase()}
      </text>
      <rect x={x + w - 66} y="38" width="48" height="20" rx="6" fill={c.badge} />
      <text x={x + w - 42} y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill={c.badgeText} fontFamily="sans-serif">
        {hpLabel(product.hp)} HP
      </text>
      <rect x={x + 14} y="84" width={w - 28} height="9" rx="4.5" fill={c.vent} />
      <rect x={x + 18} y="89" width={w - 36} height="6" rx="3" fill={c.louver} />
      <g className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        {[0.2, 0.4, 0.6, 0.8].map((f) => flow(f, `M${x + w * f} 104c-10 18 10 30-2 56`))}
      </g>
    </>
  )
}

function FloorUnit({ product }) {
  return (
    <>
      <rect x="70" y="12" width="88" height="186" rx="16" fill="#F5FAFC" stroke="#C7DBE3" strokeWidth="2" />
      <rect x="84" y="26" width="60" height="8" rx="4" fill="#B7D2DC" />
      <rect x="88" y="46" width="52" height="18" rx="5" fill="#0B2533" />
      <text x="114" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7FDDEE" fontFamily="sans-serif">
        {hpLabel(product.hp)} HP
      </text>
      <text x="114" y="96" textAnchor="middle" fontSize="15" fontWeight="800" fill={product.accent} fontFamily="sans-serif" letterSpacing="1">
        {product.brand.toUpperCase()}
      </text>
      {[124, 138, 152, 166].map((y) => (
        <rect key={y} x="84" y={y} width="60" height="6" rx="3" fill="#D8E8EE" />
      ))}
      <rect x="82" y="198" width="12" height="6" rx="2" fill="#9BB4BF" />
      <rect x="134" y="198" width="12" height="6" rx="2" fill="#9BB4BF" />
      <g className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        {flow('a', 'M148 30c24-10 40 6 64-4')}
        {flow('b', 'M148 38c26-6 36 12 62 4')}
      </g>
    </>
  )
}

/**
 * Illustrated unit tinted per brand, used when a product has no photo.
 * Airflow lines appear when the parent card (class "group") is hovered.
 */
export default function ProductArt({ product }) {
  if (product.image) {
    return <img src={product.image} alt={product.name} className="h-full w-full object-contain p-4" loading="lazy" />
  }
  return (
    <svg viewBox="0 0 320 210" role="img" aria-label={`Illustration of the ${product.name}`} className="h-full w-full">
      {product.type === 'floor' ? <FloorUnit product={product} /> : <WallUnit product={product} />}
      <Outdoor accent={product.accent} />
    </svg>
  )
}