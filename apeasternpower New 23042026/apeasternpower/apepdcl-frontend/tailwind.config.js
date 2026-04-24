/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        /* Brand (APEPDCL blue) — driven by brand-themes.css + html[data-theme] */
        brand: {
          50:  'rgb(var(--color-brand-50)  / <alpha-value>)',
          100: 'rgb(var(--color-brand-100) / <alpha-value>)',
          200: 'rgb(var(--color-brand-200) / <alpha-value>)',
          300: 'rgb(var(--color-brand-300) / <alpha-value>)',
          400: 'rgb(var(--color-brand-400) / <alpha-value>)',
          500: 'rgb(var(--color-brand-500) / <alpha-value>)',
          600: 'rgb(var(--color-brand-600) / <alpha-value>)',
          700: 'rgb(var(--color-brand-700) / <alpha-value>)',
          800: 'rgb(var(--color-brand-800) / <alpha-value>)',
          900: 'rgb(var(--color-brand-900) / <alpha-value>)',
          950: 'rgb(var(--color-brand-950) / <alpha-value>)',
        },
        /* Semantic status */
        success: {
          50:  '#f0fdf4', 100: '#dcfce7',
          200: '#bbf7d0', 400: '#4ade80',
          500: '#22c55e', 600: '#16a34a',
          700: '#15803d', 800: '#166534',
        },
        warning: {
          50:  '#fffbeb', 100: '#fef3c7',
          200: '#fde68a', 400: '#fbbf24',
          500: '#f59e0b', 600: '#d97706',
          700: '#b45309', 800: '#92400e',
        },
        danger: {
          50:  '#fef2f2', 100: '#fee2e2',
          200: '#fecaca', 400: '#f87171',
          500: '#ef4444', 600: '#dc2626',
          700: '#b91c1c', 800: '#991b1b',
        },
        info: {
          50:  '#eff6ff', 100: '#dbeafe',
          500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8',
        },
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Courier New', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
      },
      spacing: {
        /* Semantic spacing aliases */
        'page': '1.5rem',       /* 24px — default page padding */
        'page-lg': '3rem',      /* 48px — desktop page padding */
        'section': '4rem',      /* 64px — between major sections */
      },
      maxWidth: {
        'content': '1280px',
        'narrow': '800px',
      },
      boxShadow: {
        /* Flat, minimal shadows */
        card:       '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
        'card-lg':  '0 10px 15px -3px rgb(0 0 0 / 0.07), 0 4px 6px -4px rgb(0 0 0 / 0.05)',
        'card-xl':  '0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.04)',
      },
      borderRadius: {
        /* Corporate radius scale */
        DEFAULT: '0.375rem',  /* 6px — default */
        'sm': '0.25rem',      /* 4px */
        'md': '0.5rem',       /* 8px */
        'lg': '0.75rem',      /* 12px */
        'xl': '1rem',         /* 16px */
        '2xl': '1.5rem',      /* 24px */
      },
      animation: {
        'fade-in':  'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
        shimmer:    'shimmer 1.5s infinite',
        'spin-slow': 'spin 2s linear infinite',
      },
      keyframes: {
        fadeIn:   { from: { opacity: '0' },                               to: { opacity: '1' } },
        slideUp:  { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        shimmer:  { '0%': { backgroundPosition: '-200% 0' },             '100%': { backgroundPosition: '200% 0' } },
      },
      transitionProperty: {
        DEFAULT: 'color, background-color, border-color, box-shadow, transform, opacity',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms')({ strategy: 'class' }),
    require('@tailwindcss/typography'),
  ],
};
