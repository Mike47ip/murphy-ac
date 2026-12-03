// src/data/shop.js  [MODIFIED: 9 brands, GH₵ currency, products now generated from the brands list]
// Shop catalogue. Prices, specs and copy are PLACEHOLDERS: match them to your real stock before launch.
export const CURRENCY = 'GHS'

export const formatPrice = (n) =>
  new Intl.NumberFormat('en-GH', { style: 'currency', currency: CURRENCY, maximumFractionDigits: 0 }).format(n)

// One row per brand. `accent` tints the product illustration; p15 / p25 are the 1.5 HP and 2.5 HP prices in GH₵.
// To use a real photo for a brand, add e.g. `image15: nasco15Photo` and pass it through in `makeProducts` below.
export const brands = [
  { name: 'Nasco', accent: '#E0623F', p15: 3400, p25: 5800 },
  { name: 'Midea', accent: '#1F78C8', p15: 3900, p25: 6500 },
  { name: 'Hisense', accent: '#12A58B', p15: 4000, p25: 6700 },
  { name: 'LG', accent: '#C2185B', p15: 5200, p25: 8900 },
  { name: 'Samsung', accent: '#2A4FA8', p15: 5000, p25: 8600 },
  { name: 'Haier', accent: '#2E9E4F', p15: 3900, p25: 6500 },
  { name: 'Gree', accent: '#D4891A', p15: 3800, p25: 6400 },
  { name: 'TCL', accent: '#D83A3A', p15: 3600, p25: 6100 },
  { name: 'Sharp', accent: '#7A4FD0', p15: 4300, p25: 7200 },
]

const SIZES = {
  1.5: { key: 'p15', id: '15', kw: 3.5, btu: 12000, room: 'about 28 m²' },
  2.5: { key: 'p25', id: '25', kw: 7, btu: 24000, room: 'about 55 m²' },
}

const makeProducts = () =>
  brands.flatMap((b) =>
    Object.entries(SIZES).map(([hp, s]) => ({
      id: `${b.name.toLowerCase()}-${s.id}`,
      brand: b.name,
      name: `${b.name} ${hp} HP Split Unit`,
      hp: Number(hp),
      kw: s.kw,
      btu: s.btu,
      price: b[s.key],
      accent: b.accent,
      image: null,
      features: [
        `About ${s.kw} kW (${s.btu.toLocaleString()} BTU/h) cooling`,
        'Wall-mounted split with remote',
        `Rooms up to ${s.room}`,
      ],
    })),
  )

export const products = makeProducts()

// `kind` is used by the cart: 'install' powers the "you have units but no installation" nudge.
export const services = [
  { id: 'install', kind: 'install', name: 'Standard installation', blurb: 'Fitting, bracket, up to 3 m of pipe, pressure test and handover.', price: 500, unit: 'per unit' },
  { id: 'pipe', kind: 'extra', name: 'Extra pipework', blurb: 'Copper pipe and insulation beyond the first 3 m.', price: 90, unit: 'per metre' },
  { id: 'bracket', kind: 'extra', name: 'Outdoor unit bracket', blurb: 'Wall bracket for the outdoor unit.', price: 180, unit: 'each' },
  { id: 'service', kind: 'care', name: 'One-off service', blurb: 'Filter and coil clean, safety check and written report.', price: 250, unit: 'per unit' },
  { id: 'annual', kind: 'care', name: 'Annual care plan', blurb: 'A full service every year, reminders and 10% off repairs.', price: 400, unit: 'per unit / year' },
]

export const catalog = Object.fromEntries([...products, ...services].map((x) => [x.id, x]))