/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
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
