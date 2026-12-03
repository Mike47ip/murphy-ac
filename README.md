# DeMurphy AC website

React 18 + Vite + Tailwind CSS 3 + React Router 6, plain JavaScript.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Project structure

```
src/
  main.jsx                  entry: fonts, router, styles
  App.jsx                   route table
  index.css                 theme tokens (light/dark), keyframes, a few component classes
  data/
    site.js                 company name, phone, email, hours, nav links
    content.js              all copy: plans, steps, stats, quotes, pins, calculator options
  lib/climate.js            temperature -> colour/state helpers used by the hero
  hooks/
    useInView.js            scroll-into-view flag
    useCountUp.js           number tween for the stats
    usePrefersReducedMotion.js
    useDocumentTitle.js
  components/
    layout/                 Layout, Navbar (with mobile menu), Footer
    ui/                     Button, Logo, Reveal, SectionHead, PageHeader, CheckIcon
    hero/                   Hero, FlowCanvas (air currents), ThermostatDial
    services/               SalesCard, InstallCard, CareCard, ServicesSection
    Marquee.jsx  RoomShowcase.jsx  SizeCalculator.jsx  ProcessTimeline.jsx
    PlansSection.jsx  Stats.jsx  Testimonials.jsx  CtaBand.jsx  ContactForm.jsx
  pages/
    Home.jsx  ServicesPage.jsx  SizingPage.jsx  CarePlansPage.jsx  ContactPage.jsx  NotFound.jsx
```

Routes: `/`, `/services`, `/sizing`, `/care-plans`, `/contact`.

## Before you launch

1. **Company details**: edit `src/data/site.js` (name, phone, email, hours).
2. **Copy and prices**: edit `src/data/content.js`. Prices, stats and testimonials are placeholders.
3. **Real room photo**: save a landscape photo as `public/murphy-room.jpg`. `RoomShowcase` switches from the
   illustration to your photo automatically. Move the hotspot pins by editing the `x` / `y` values in `pins`
   (`src/data/content.js`).
4. **Contact form**: copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to a Formspree/Getform URL or your
   own API. Without it the form shows the success state but sends nothing.
5. **Colours**: the palette lives in CSS variables at the top of `src/index.css` and is mapped to Tailwind names in
   `tailwind.config.js`.

## Deploying

It's a single-page app, so the host must rewrite unknown paths to `index.html`. Both are already set up:
`public/_redirects` for Netlify and Cloudflare Pages, `vercel.json` for Vercel.
