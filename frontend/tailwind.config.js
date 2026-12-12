/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#fbf2f3', 100: '#f6e1e3', 200: '#ecbfc3', 400: '#c4525c', 500: '#a62a35', 600: '#82171f', 700: '#6d1219', 800: '#4f0d12' },
        ink: { 900: '#0f1220', 800: '#1c2237', 700: '#2a3150', 500: '#5b6382', 300: '#a9afc6', 100: '#e8eaf2' },
        peach: { 100: '#fdeee3', 300: '#f6c39d', 400: '#f0a672', 500: '#e88a4b' },
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], display: ['"Sora"', 'Inter', 'sans-serif'] },
      boxShadow: { soft: '0 10px 30px -12px rgba(28,34,55,.18)' },
      keyframes: { floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } }, dash: { to: { strokeDashoffset: '0' } } },
      animation: { floaty: 'floaty 5s ease-in-out infinite' },
    },
  },
  plugins: [],
};
