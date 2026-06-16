/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7ff',
          100: '#ebf0ff',
          200: '#d6e0ff',
          300: '#b3c5xff',
          400: '#85a1ff',
          500: '#4f73ff',
          600: '#2b4cff',
          700: '#1a35eb',
          800: '#1429c4',
          900: '#14259c',
          950: '#0b135c',
        },
        secondary: {
          50: '#fcf6ff',
          100: '#f7ebff',
          200: '#eed1ff',
          300: '#e0a8ff',
          400: '#cd70ff',
          500: '#b83dfa',
          600: '#9d1ee2',
          700: '#8215be',
          800: '#6c149c',
          900: '#59127d',
          950: '#3d045c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
