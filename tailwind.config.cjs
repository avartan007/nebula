/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        nebula: {
          900: '#0a0a1a',
          800: '#12122e',
          700: '#1a1a42',
          600: '#252560',
          500: '#3a3a80',
          400: '#5858a8',
          300: '#8080c0',
          100: '#d8d8ec',
        },
        cosmic: {
          purple: '#7c3aed',
          blue: '#3b82f6',
          pink: '#ec4899',
          gold: '#f59e0b',
          teal: '#14b8a6',
          red: '#ef4444',
          green: '#22c55e',
        },
        star: {
          white: '#f0f0ff',
          dim: '#a0a0c0',
        },
      },
    },
  },
  plugins: [],
};
