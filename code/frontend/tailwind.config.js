/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glass: {
          100: 'rgba(255, 255, 255, 0.1)',
          200: 'rgba(255, 255, 255, 0.2)',
          300: 'rgba(255, 255, 255, 0.3)',
        },
        vitarn: {
          gold: '#fbbf24',
      green: '#22c55e',
      amber: '#f59e0b',
      orange: '#f97316',
      red: '#ef4444',
    }
      }
    },
  },
  plugins: [],
}

