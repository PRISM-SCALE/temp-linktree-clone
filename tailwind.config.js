/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'vst-green-top': '#3F8C4B',
        'vst-green-bottom': '#60B446',
        'vst-green': '#306E3C',
      },
    },
  },
  plugins: [],
};
