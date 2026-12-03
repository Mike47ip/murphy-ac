// src/data/content.js  [MODIFIED: plan prices changed from $ to GH₵]
export const marqueeWords = [
  'Wall split systems',
  'Multi-room',
  'Ducted cooling',
  'Heat pumps',
  'Commercial units',
  'Server room cooling',
  'Annual servicing',
  'Emergency repairs',
]

export const installChecks = [
  'Survey and pipe route agreed with you',
  'Pipework flushed and pressure-tested',
  'System vacuumed before refrigerant goes in',
  'Handover walk-through and remote set-up',
]

export const careItems = [
  'Filter and coil clean',
  'Refrigerant pressure and electrical safety check',
  'Drain line flush so it never leaks on your wall',
  'A written report on how your system is performing',
]

export const pins = [
  { x: '48%', y: '25%', title: 'Slim indoor unit', text: 'Under 20 cm deep, with a wide vent that spreads air without a cold draught.' },
  { x: '60%', y: '49%', title: 'Whisper-quiet', text: 'Most models run at about the volume of a quiet library on low.' },
  { x: '28%', y: '36%', title: 'Tidy pipework', text: 'We run pipes through the wall or neat trunking, never loose across the paint.' },
]

export const steps = [
  { title: 'Free survey', text: 'An engineer visits, measures up, checks your electrics and walks the pipe route with you. Takes about 40 minutes.' },
  { title: 'Written, fixed-price quote', text: "You get two or three options with the full price for each. The number you're quoted is the number you pay." },
  { title: 'Installation day', text: 'Most single-room systems are fitted in a day. We protect your floors, tidy as we go and leave the walls neat.' },
  { title: 'Commissioning and handover', text: "We test cooling, heating and drainage, then show you the remote, the timer and the filter, so you're not left guessing." },
  { title: 'Yearly care', text: 'We remind you when your service is due and book it around you. If anything goes wrong, you already have our number.' },
]

export const plans = [
  {
    name: 'One-off service',
    price: 'GH₵250',
    period: '',
    blurb: "For a unit that's due a clean.",
    features: ['Filter and coil clean', 'Safety and performance check', 'Written report'],
    cta: 'Book a service',
    service: 'One-off service',
  },
  {
    name: 'Annual care',
    price: 'GH₵400',
    period: '/ year',
    blurb: 'One full service, every year, handled for you.',
    features: ['Everything in the one-off service', 'We remind you and book the visit', '10% off any repair', 'Priority booking in summer'],
    cta: 'Choose annual care',
    service: 'Annual care plan',
    featured: true,
  },
  {
    name: 'Priority cover',
    price: 'GH₵700',
    period: '/ year',
    blurb: "For businesses and anyone who can't be without cooling.",
    features: ['Two services a year', 'Same-day emergency call-out', 'No call-out fee', '20% off parts'],
    cta: 'Get priority cover',
    service: 'Priority cover',
  },
]

export const stats = [
  { value: 4800, suffix: '+', label: 'systems installed across homes and offices' },
  { value: 12, suffix: 'yrs', label: 'in business, with the same core team' },
  { value: 98, suffix: '%', label: 'of customers would recommend us' },
  { value: 4, suffix: 'hr', label: 'typical response to a breakdown call' },
]

export const quotes = [
  { text: 'They surveyed on Monday and fitted on Thursday. The house was cool by the weekend and they left it tidier than they found it.', who: 'Marcus T.', role: 'Three-bedroom home, two split units' },
  { text: "Our server room was running hot. DeMurphy AC sized the system properly and we haven't had a warning since.", who: 'Priya N.', role: 'Office manager, accountancy practice' },
  { text: 'The annual plan means I never think about it. A reminder arrives, they come, the unit runs quietly. Nothing else to do.', who: 'Elaine R.', role: 'Annual care customer' },
]

export const serviceOptions = [
  'New installation',
  'Buy a system only',
  'Repair a breakdown',
  'One-off service',
  'Annual care plan',
  'Priority cover',
]

// Calculator
export const standardSizes = [2.0, 2.5, 3.5, 5.0, 7.0, 9.0, 12.0]
export const sunOptions = [
  { id: 'shaded', label: 'Shaded', factor: 0.88 },
  { id: 'average', label: 'Average', factor: 1 },
  { id: 'sunny', label: 'Very sunny', factor: 1.18 },
]