// src/data/shop.js  [MODIFIED: real stock list (8 brands, 29 products) with 2.0/3.5/5.0 HP sizes, service prices updated]
// Shop catalogue: the stock Murphy AC has available now. All prices are in GH₵, unit only (installation is separate).
export const CURRENCY = 'GHS'

export const formatPrice = (n) =>
  new Intl.NumberFormat('en-GH', { style: 'currency', currency: CURRENCY, maximumFractionDigits: 0 }).format(n)

export const hpLabel = (hp) => hp.toFixed(1)

// Cooling capacity for each horsepower rating (approximate, and what the size calculator recommends from).
export const SIZE_SPECS = {
  1.5: { kw: 3.5, btu: 12000, room: 'about 28 m²' },
  2: { kw: 5.3, btu: 18000, room: 'about 42 m²' },
  2.5: { kw: 7, btu: 24000, room: 'about 55 m²' },
  3.5: { kw: 10.5, btu: 36000, room: 'about 85 m²' },
  5: { kw: 14, btu: 48000, room: 'about 115 m²' },
}
// Object keys like 2 and 5 sort before 1.5 in JS, so sort numerically.
export const sizes = Object.keys(SIZE_SPECS).map(Number).sort((a, b) => a - b)
export const calcSizes = sizes.map((hp) => ({ hp, ...SIZE_SPECS[hp] }))

export const types = [
  { id: 'standard', label: 'Standard' },
  { id: 'inverter', label: 'Inverter' },
  { id: 'black', label: 'Inverter Black Mirror' },
  { id: 'floor', label: 'Floor standing inverter' },
]

const TYPE_NAME = {
  standard: 'Split Unit',
  inverter: 'Inverter Split Unit',
  black: 'Inverter Black Mirror',
  floor: 'Floor Standing Inverter',
}
const TYPE_FORM = {
  standard: 'Wall-mounted split unit',
  inverter: 'Wall-mounted inverter: adjusts power to hold the temperature',
  black: 'Inverter with a black mirror finish',
  floor: 'Floor-standing cabinet, no wall mounting needed',
}
const TYPE_PREFIX = { standard: '', inverter: 'inv-', black: 'blk-', floor: 'flr-' }

// [brand, accent colour for the illustration, type, { HP: price }]
const LIST = [
  ['Nasco', '#E0623F', 'standard', { 1.5: 3200, 2: 5500, 2.5: 7500 }],
  ['Roch', '#C77D12', 'standard', { 1.5: 3500, 2: 5500, 2.5: 7800 }],
  ['Midea', '#1F78C8', 'standard', { 1.5: 4500, 2: 6800, 2.5: 9000 }],
  ['Sigma', '#8E5CC9', 'standard', { 1.5: 3300, 2: 5800, 2.5: 8000 }],
  ['Pearl', '#D14D8F', 'standard', { 1.5: 3000, 2: 5000, 2.5: 6800 }],
  ['Innova', '#2E9E4F', 'standard', { 1.5: 2799 }],
  ['Hisense', '#12A58B', 'standard', { 1.5: 4700, 2: 6800, 2.5: 8700 }],
  ['TCL', '#D83A3A', 'standard', { 2: 5500 }],
  ['TCL', '#D83A3A', 'inverter', { 1.5: 4000, 2: 6200, 2.5: 7200 }],
  ['TCL', '#D83A3A', 'black', { 1.5: 4800, 2: 6800, 2.5: 8500 }],
  ['TCL', '#D83A3A', 'floor', { 2: 9500, 3.5: 15500, 5: 22500 }],
]

// Real photos: import one and add it as `image` when building a product (see `image: null` below).
export const products = LIST.flatMap(([brand, accent, type, prices]) =>
  Object.entries(prices)
    .map(([hpKey, price]) => [Number(hpKey), price])
    .sort((a, b) => a[0] - b[0])
    .map(([hp, price]) => {
      const spec = SIZE_SPECS[hp]
      return {
        id: `${brand.toLowerCase()}-${TYPE_PREFIX[type]}${hp * 10}`,
        brand,
        type,
        typeLabel: types.find((t) => t.id === type).label,
        name: `${brand} ${hpLabel(hp)} HP ${TYPE_NAME[type]}`,
        hp,
        kw: spec.kw,
        btu: spec.btu,
        price,
        accent,
        image: null,
        features: [
          `About ${spec.kw} kW (${spec.btu.toLocaleString()} BTU/h) cooling`,
          TYPE_FORM[type],
          `Rooms up to ${spec.room}`,
        ],
      }
    }),
)

export const brands = [...new Map(LIST.map(([name, accent]) => [name, { name, accent }])).values()]

// `kind` is used by the cart: 'install' powers the "you have units but no installation" nudge.
// Extra pipework, bracket and annual care prices are placeholders: replace them when you have real figures.
export const services = [
  { id: 'install', kind: 'install', name: 'Standard installation', blurb: 'Fitting, bracket, up to 3 m of pipe, pressure test and handover.', price: 500, unit: 'per unit' },
  { id: 'pipe', kind: 'extra', name: 'Extra pipework', blurb: 'Copper pipe and insulation beyond the first 3 m.', price: 90, unit: 'per metre' },
  { id: 'bracket', kind: 'extra', name: 'Outdoor unit bracket', blurb: 'Wall bracket for the outdoor unit.', price: 180, unit: 'each' },
  { id: 'service', kind: 'care', name: 'Servicing', blurb: 'Filter and coil clean, safety check and written report.', price: 300, unit: 'per unit' },
  { id: 'service-gas', kind: 'care', name: 'Servicing with gas', blurb: 'Full service plus a refrigerant gas top-up.', price: 400, unit: 'per unit' },
  { id: 'annual', kind: 'care', name: 'Annual care plan', blurb: 'A full service every year, reminders and 10% off repairs.', price: 400, unit: 'per unit / year' },
]

export const catalog = Object.fromEntries([...products, ...services].map((x) => [x.id, x]))