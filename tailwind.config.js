/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Theme tokens live in src/index.css so light/dark can swap them.
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        panel: 'var(--panel)',
        'on-panel': 'var(--on-panel)',
        'panel-muted': 'var(--panel-muted)',
        'cyan-deep': 'var(--cyan-deep)',
        unit: 'var(--unit)',
        cyan: { DEFAULT: '#7FDDEE' },
        heat: '#FF7050',
        navy: '#0B2533',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', '"Figtree Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Figtree Variable"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        spinfan: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'spin-slow': 'spinfan 5s linear infinite',
      },
    },
  },
  plugins: [],
}
