/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf8f6',
          100: '#fbeee9',
          200: '#f7ddd3',
          300: '#eebfae',
          400: '#e0987f',
          500: '#d17253', // terracotta
          600: '#be5a3c',
          700: '#9e462f',
          800: '#833b2a',
          900: '#6c3326',
          950: '#3a1811',
        },
        gold: {
          50: '#fdfbe7',
          100: '#fbf7c3',
          200: '#f6ee8b',
          300: '#eed94d',
          400: '#e4bf1e',
          500: '#ca9e10', // gourmet gold
          600: '#ab7c0b',
          700: '#885a0c',
          800: '#714910',
          950: '#231200',
        },
        dark: {
          950: '#090807', // premium deep charcoal
          900: '#12100f',
          800: '#1a1816',
          700: '#2c2825',
          600: '#433d39',
          500: '#5c544e',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-down': 'slideDown 0.4s ease-out forwards',
        'bounce-soft': 'bounceSoft 2s infinite',
        'spin-slow': 'spin 15s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
