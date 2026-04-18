import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)'],
        mono: ['var(--font-geist-mono)'],
      },
      colors: {
        cavaliers: {
          50: '#f8fafc',
          primary: '#6F263D',
          secondary: '#FFB612',
          accent: '#041E42',
        },
        heat: {
          primary: '#98002E',
          secondary: '#000000',
          accent: '#F9A01B',
        },
        lakers: {
          primary: '#552583',
          secondary: '#FDB927',
          accent: '#000000',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      brightness: {
        150: '1.5',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-20px,0)' },
        },
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'inner-glass': 'inset 0 2px 4px 0 rgba(255, 255, 255, 0.1)',
      },
    },
  },
  plugins: [],
}

export default config

