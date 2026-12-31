/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  // hover: and group-hover: only apply on devices that really have hover
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      screens: {
        // Phones in landscape
        short: { raw: '(max-height: 500px)' },
      },
      fontFamily: {
        sans: ['"Atkinson Hyperlegible Next"', 'Verdana', 'sans-serif'],
      },
      colors: {
        latar: '#000000',
        tinta: '#ffffff',
        fokus: '#ffffff',
        // Matrix cells: correct, wrong, zero
        benar: '#ffffff',
        salah: '#3a3a3a',
        nol: { DEFAULT: '#121212', teks: '#9a9a9a' },
      },
    },
  },
  plugins: [],
};
