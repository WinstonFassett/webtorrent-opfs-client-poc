/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Calm blue primary (hue ~222). 600 = button fill, white label 6.8:1.
        primary: {
          50: '#eaf0fc',
          100: '#d6e2f9',
          600: '#2152c4',
          700: '#1b44a3',
          800: '#183a86',
        },
      },
    },
  },
  plugins: [],
};
