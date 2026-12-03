// src/data/shop.js  [NEW]
// Shop catalogue. Prices, specs and copy are PLACEHOLDERS: match them to your real stock before launch.
// Set CURRENCY to your own ISO code, e.g. 'NGN', 'GBP', 'EUR'.
export const CURRENCY = 'USD'

export const formatPrice = (n) =>
  new Intl.NumberFormat('en', { style: 'currency', currency: CURRENCY, maximumFractionDigits: 0 }).format(n)

export const brands = ['NASCO', 'Midea']

// To use a real product photo, import it and set `image`, e.g.
//   import nasco15 from '../assets/images/nasco-15hp.png'   ...   image: nasco15
// With `image: null` the card draws an illustrated unit instead.
export const products = [
  {
    id: 'nasco-15',
    brand: 'NASCO',
    name: 'NASCO 1.5 HP Split Unit',
    hp: 1.5,
    kw: 3.5,
    btu: 12000,
    price: 449,
    accent: '#E0623F',
    image: null,
    features: ['About 3.5 kW (12,000 BTU/h) cooling', 'Wall-mounted split with remote', 'Rooms up to about 28 m²'],
  },
  {
    id: 'nasco-25',
    brand: 'NASCO',
    name: 'NASCO 2.5 HP Split Unit',
    hp: 2.5,
    kw: 7,
    btu: 24000,
    price: 749,
    accent: '#E0623F',
    image: null,
    features: ['About 7 kW (24,000 BTU/h) cooling', 'Wall-mounted split with remote', 'Rooms up to about 55 m²'],
  },
  {
    id: 'midea-15',
    brand: 'Midea',
    name: 'Midea 1.5 HP Split Unit',
    hp: 1.5,
    kw: 3.5,
    btu: 12000,
    price: 529,
    accent: '#1F78C8',
    image: null,
    features: ['About 3.5 kW (12,000 BTU/h) cooling', 'Wall-mounted split with remote', 'Rooms up to about 28 m²'],
  },
  {
    id: 'midea-25',
    brand: 'Midea',
    name: 'Midea 2.5 HP Split Unit',
    hp: 2.5,
    kw: 7,
    btu: 24000,
    price: 869,
    accent: '#1F78C8',
    image: null,
    features: ['About 7 kW (24,000 BTU/h) cooling', 'Wall-mounted split with remote', 'Rooms up to about 55 m²'],
  },
]

// `kind` is used by the cart: 'install' powers the "you have units but no installation" nudge.
export const services = [
  { id: 'install', kind: 'install', name: 'Standard installation', blurb: 'Fitting, bracket, up to 3 m of pipe, pressure test and handover.', price: 120, unit: 'per unit' },
  { id: 'pipe', kind: 'extra', name: 'Extra pipework', blurb: 'Copper pipe and insulation beyond the first 3 m.', price: 18, unit: 'per metre' },
  { id: 'bracket', kind: 'extra', name: 'Outdoor unit bracket', blurb: 'Wall bracket for the outdoor unit.', price: 35, unit: 'each' },
  { id: 'service', kind: 'care', name: 'One-off service', blurb: 'Filter and coil clean, safety check and written report.', price: 129, unit: 'per unit' },
  { id: 'annual', kind: 'care', name: 'Annual care plan', blurb: 'A full service every year, reminders and 10% off repairs.', price: 199, unit: 'per unit / year' },
]

export const catalog = Object.fromEntries([...products, ...services].map((x) => [x.id, x]))