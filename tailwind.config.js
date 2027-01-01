/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'bubblegum-sans': ['Bubblegum Sans', 'cursive'],
        'patrick-hand': ['Patrick Hand', 'cursive'],
      },
    },
  },
  plugins: [],
} 