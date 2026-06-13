/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Lato', 'sans-serif'],
      },
      colors: {
        brown: {
          50:  '#fdf8f3',
          100: '#f5e9d8',
          200: '#ead3b1',
          300: '#d9b48a',
          400: '#c89462',
          500: '#b87540',
          600: '#9a5e2f',
          700: '#7d4a22',
          800: '#5e3617',
          900: '#3e220d',
          950: '#251309',
        },
        cream: {
          50:  '#fffdf9',
          100: '#fdf5e8',
          200: '#faeacf',
          300: '#f5d9a8',
          400: '#eec47a',
        },
      },
    },
  },
  plugins: [],
}
