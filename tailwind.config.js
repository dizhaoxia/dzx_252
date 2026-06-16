/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'breathe': 'breathe 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'coin-fly': 'coinFly 0.8s ease-out forwards',
        'shake': 'shake 0.5s ease-in-out',
        'balloon': 'balloonRise 3s ease-out forwards',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { boxShadow: '0 0 20px 5px rgba(255, 215, 0, 0.4)' },
          '50%': { boxShadow: '0 0 40px 15px rgba(255, 215, 0, 0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        coinFly: {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '1' },
          '100%': { transform: 'translate(var(--tx), var(--ty)) scale(0.5)', opacity: '0' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-10px)' },
          '75%': { transform: 'translateX(10px)' },
        },
        balloonRise: {
          '0%': { transform: 'translateY(0) scale(0.5)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(-200px) scale(1)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
