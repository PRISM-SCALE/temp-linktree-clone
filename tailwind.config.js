/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'vst-green-top': '#276B39',
        'vst-green-bottom': '#41843A',
        'vst-green': '#1F5230',
      },
    },
  },
  plugins: [],
};
