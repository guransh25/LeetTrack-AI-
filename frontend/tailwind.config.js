/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        // ── Dark dashboard palette ──────────────────────────────────────
        d: {
          bg:      '#0d1117',   // page background
          sidebar: '#161c2d',   // sidebar / topbar
          card:    '#1a2035',   // card background
          card2:   '#202840',   // slightly lighter card
          border:  '#2a3548',   // borders
          hover:   '#1f2844',   // hover state
          text:    '#e2e8f0',   // primary text
          muted:   '#8892a4',   // secondary text
          faint:   '#4a5568',   // placeholder / disabled
        },
        // ── Brand primary ───────────────────────────────────────────────
        primary: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
        },
        // ── Semantic ────────────────────────────────────────────────────
        success: { 50: '#f0fdf4', 100: '#dcfce7', 500: '#22c55e', 600: '#16a34a' },
        warning: { 50: '#fffbeb', 100: '#fef3c7', 500: '#f59e0b', 600: '#d97706' },
        danger:  { 50: '#fef2f2', 100: '#fee2e2', 500: '#ef4444', 600: '#dc2626' },
      },
      boxShadow: {
        card:    '0 1px 3px rgba(0,0,0,0.3)',
        'card-lg':'0 8px 32px rgba(0,0,0,0.4)',
        glow:    '0 0 20px rgba(99,102,241,0.25)',
      },
      animation: {
        'fade-in':  'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.35s ease-out',
        'shimmer':  'shimmer 1.8s infinite linear',
        'pulse-soft': 'pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' },              to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        shimmer: { from: { backgroundPosition: '-400px 0' }, to: { backgroundPosition: '400px 0' } },
      },
    },
  },
  plugins: [],
};
