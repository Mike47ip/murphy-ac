// src/components/shop/FilterSelect.jsx  [NEW: dropdown used for brand, size and type. Replaces BrandSelect.jsx, which you can delete]
/** Native dropdown styled as a pill. `options` is [{ value, label }]; the caller supplies the "All ..." option. */
export default function FilterSelect({ id, label, value, onChange, options }) {
  return (
    <div className="relative inline-block">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-w-[170px] cursor-pointer appearance-none rounded-full border border-line bg-surface py-3 pl-5 pr-11 font-medium transition hover:border-ink focus:border-cyan-deep focus:outline-none focus:ring-4 focus:ring-cyan/35"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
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