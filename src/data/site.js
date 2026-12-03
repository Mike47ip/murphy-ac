// src/data/site.js  [MODIFIED: added the Shop link to navLinks]
// Company details used across the site. Replace the placeholders before launch.
export const site = {
  name: 'DeMurphy AC',
  phone: '(555) 014-2290',
  phoneHref: 'tel:+15550142290',
  email: 'hello@murphyac.example',
  hours: 'Mon to Sat, 7am to 7pm. Emergency line 24/7 for care plan customers.',
}

export const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/shop', label: 'Shop' },
  { to: '/sizing', label: 'Size a system' },
  { to: '/care-plans', label: 'Care plans' },
  { to: '/contact', label: 'Contact' },
]