import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm paper background + ink — editorial travel-guide feel
        cream: '#F7F3EC',
        ink: '#1F1D1A',
        // Deep pine — primary brand (alpine / European journey)
        brand: {
          50: '#F0F7F4',
          100: '#D9EBE3',
          200: '#B4D7C9',
          300: '#85BBA8',
          400: '#579A84',
          500: '#3A7D68',
          600: '#2C6353',
          700: '#254F44',
          800: '#204038',
          900: '#1C352F',
        },
        // Warm amber — accent (sunlight, maps, wayfinding)
        accent: {
          50: '#FDF6EC',
          100: '#F9E7C8',
          200: '#F2CD8C',
          300: '#EBB254',
          400: '#E59B2E',
          500: '#D9821A',
          600: '#BD6714',
          700: '#9C4E14',
          800: '#7F3F17',
          900: '#6A3616',
        },
        // Warm neutrals for surfaces, borders, muted text
        sand: {
          50: '#FAF7F1',
          100: '#F2ECE1',
          200: '#E6DDCC',
          300: '#D5C8B0',
          400: '#B8A888',
          500: '#93815F',
          600: '#6B5D45',
          700: '#4E4535',
          800: '#332E24',
          900: '#221F19',
        },
        // Back-compat aliases (previously referenced tokens)
        primary: '#2C6353',
        secondary: '#D9821A',
      },
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        serif: ['ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(31, 29, 26, 0.04), 0 8px 24px -12px rgba(31, 29, 26, 0.18)',
        'card-hover':
          '0 2px 4px rgba(31, 29, 26, 0.05), 0 20px 40px -16px rgba(31, 29, 26, 0.28)',
        soft: '0 1px 2px rgba(31, 29, 26, 0.06)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.4s ease-out both',
      },
    },
  },
  plugins: [],
}
export default config
