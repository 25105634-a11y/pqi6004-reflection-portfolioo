/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F8FAFC',
        ink: '#0F172A',
        body: '#475569',
        indigo: { 600: '#4F46E5' },
        sky: { 600: '#0284C7' },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        soft: '0 12px 34px rgba(15, 23, 42, .07)',
      },
    },
  },
  plugins: [],
}
