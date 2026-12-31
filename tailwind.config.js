/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  // hover: and group-hover: only apply on devices that really have hover
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Atkinson Hyperlegible Next"', 'Verdana', 'sans-serif'],
      },
      colors: {
        latar: '#000000',
        tinta: '#ffffff',
        redup: '#b8b8b8',
        kartu: '#0e0e0e',
        garis: { DEFAULT: '#2c2c2c', gelap: '#222222', sedang: '#555555', terang: '#8a8a8a' },
      },
    },
  },
  plugins: [],
};
