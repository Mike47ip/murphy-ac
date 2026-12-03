// src/components/shop/ProductArt.jsx  [NEW]
/**
 * Illustrated indoor + outdoor unit, tinted per brand. Used when a product has no photo.
 * Airflow lines appear when the parent card (class "group") is hovered.
 */
export default function ProductArt({ product }) {
  if (product.image) {
    return <img src={product.image} alt={product.name} className="h-full w-full object-contain p-4" loading="lazy" />
  }
  const wide = product.hp >= 2
  const w = wide ? 276 : 244
  const x = (320 - w) / 2

  return (
    <svg viewBox="0 0 320 210" role="img" aria-label={`Illustration of the ${product.name}`} className="h-full w-full">
      {/* indoor unit */}
      <rect x={x} y="22" width={w} height="78" rx="18" fill="#F5FAFC" stroke="#C7DBE3" strokeWidth="2" />
      <rect x={x + 18} y="40" width={wide ? 120 : 96} height="6" rx="3" fill="#D8E8EE" />
      <text x={x + 18} y="72" fontSize="17" fontWeight="800" fill={product.accent} fontFamily="sans-serif" letterSpacing="1">
        {product.brand.toUpperCase()}
      </text>
      <rect x={x + w - 62} y="38" width="44" height="20" rx="6" fill="#0B2533" />
      <text x={x + w - 40} y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7FDDEE" fontFamily="sans-serif">
        {product.hp} HP
      </text>
      <rect x={x + 14} y="84" width={w - 28} height="9" rx="4.5" fill="#B7D2DC" />
      <rect x={x + 18} y="89" width={w - 36} height="6" rx="3" fill="#8FB2C0" />

      {/* airflow on hover */}
      <g className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        {[0.2, 0.4, 0.6, 0.8].map((f) => (
          <path
            key={f}
            className="airline"
            d={`M${x + w * f} 104c-10 18 10 30-2 56`}
            style={{ transition: 'none' }}
          />
        ))}
      </g>

      {/* outdoor unit */}
      <rect x="214" y="132" width="86" height="64" rx="8" fill="#E8F1F4" stroke="#C7DBE3" strokeWidth="2" />
      <circle cx="257" cy="164" r="22" fill="none" stroke="#B7D2DC" strokeWidth="3" />
      <g style={{ transformOrigin: '257px 164px' }} className="animate-spin-slow">
        {[0, 120, 240].map((d) => (
          <ellipse key={d} cx="257" cy="153" rx="5" ry="11" fill={product.accent} opacity=".85" transform={`rotate(${d} 257 164)`} />
        ))}
      </g>
      <circle cx="257" cy="164" r="3.5" fill="#0B2533" />
      <rect x="226" y="196" width="10" height="6" rx="2" fill="#9BB4BF" />
      <rect x="278" y="196" width="10" height="6" rx="2" fill="#9BB4BF" />
    </svg>
  )
}