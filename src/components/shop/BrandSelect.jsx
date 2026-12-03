// src/components/shop/BrandSelect.jsx  [NEW]
export default function BrandSelect({ brands, value, onChange }) {
  return (
    <div className="relative inline-block">
      <label htmlFor="brand-select" className="sr-only">
        Brand
      </label>
      <select
        id="brand-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-w-[200px] cursor-pointer appearance-none rounded-full border border-line bg-surface py-3 pl-5 pr-12 font-medium transition hover:border-ink focus:border-cyan-deep focus:outline-none focus:ring-4 focus:ring-cyan/35"
      >
        <option value="all">All brands ({brands.length})</option>
        {brands.map((b) => (
          <option key={b} value={b}>
            {b}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 8l5 5 5-5" />
      </svg>
    </div>
  )
}