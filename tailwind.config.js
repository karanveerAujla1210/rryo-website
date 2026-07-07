/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0D9488',
          50: '#ECFDF5',
          100: '#CCFBF1',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0F766E',
          700: '#115E59',
        },
        accent: {
          DEFAULT: '#8B5CF6',
          50: '#F5F3FF',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          700: '#6D28D9',
        },
        ink: {
          DEFAULT: '#0F172A',
          900: '#020617',
          800: '#111827',
          700: '#1D2A45',
          600: '#334155',
          400: '#64748B',
          200: '#CBD5E1',
        },
        surface: {
          DEFAULT: '#F8FAFC',
          dim: '#E2E8F0',
          dark: '#020617',
          darkCard: '#08101F',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-light': 'linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)',
        'grid-dark': 'linear-gradient(to right, rgba(226,232,240,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.06) 1px, transparent 1px)',
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(20,184,166,0.18), transparent 60%)',
        'hero-glow': 'radial-gradient(circle at top right, rgba(139,92,246,0.18), transparent 32%)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(20,184,166,0.15), 0 8px 30px -8px rgba(20,184,166,0.35)',
        glowSoft: '0 0 0 1px rgba(139,92,246,0.12), 0 20px 60px -20px rgba(139,92,246,0.25)',
        card: '0 1px 2px rgba(15,23,42,0.04), 0 12px 24px -12px rgba(15,23,42,0.12)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        drift: {
          '0%': { transform: 'translate(0,0)' },
          '50%': { transform: 'translate(20px,-16px)' },
          '100%': { transform: 'translate(0,0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.5 },
          '50%': { opacity: 1 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        drift: 'drift 10s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
