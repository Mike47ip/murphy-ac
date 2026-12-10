// src/data/site.js  [MODIFIED: WhatsApp number and link, address, map link]
// Company details used across the site. Replace the placeholders before launch.
export const site = {
  name: 'Murphy AC',
  phone: '+233 24 037 6615',
  phoneHref: 'tel:+233 24 037 6615',
  email: 'hello@murphyac.example',
  // WhatsApp: wa.me wants the number as digits only, country code first (no + or spaces).
  whatsappDisplay: '+233 24 037 6615',
  whatsappHref: `https://wa.me/233240376615?text=${encodeURIComponent("Hello Murphy AC, I'd like to ask about an air conditioner.")}`,
  address: 'Bremang West, opposite Revival International School, Kumasi',
  mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Revival International School, Bremang West, Kumasi')}`,
  hours: 'Mon to Sat, 7am to 7pm. Emergency line 24/7 for care plan customers.',
}

export const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/shop', label: 'Shop' },
  { to: '/sizing', label: 'Size a system' },
  { to: '/care-plans', label: 'Care plans' },
  { to: '/contact', label: 'Contact' },
]