/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#0D1B0F',
        card: '#1E3A28',
        accent: '#C9A84C',
        'text-primary': '#F5F0E8',
        'text-sub': '#A8B5A2',
        seheri: '#4FC3F7',
        iftar: '#FFB74D',
        'card-dark': '#152B1E',
        'border': '#2D5238',
      },
      fontFamily: {
        amiri: ['Amiri-Regular'],
        'amiri-bold': ['Amiri-Bold'],
        scheherazade: ['ScheherazadeNew-Regular'],
      },
    },
  },
  plugins: [],
};
