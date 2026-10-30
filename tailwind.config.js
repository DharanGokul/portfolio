/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Inter Tight"', 'Inter', 'sans-serif'],
        mark: ['Outfit', 'sans-serif'],
        label: ['"Space Grotesk"', 'sans-serif'],
        wide: ['Archivo', 'sans-serif'],
      },
      colors: {
        paper: '#F4F4F2',
        ink: '#0A0A0A',
        mute: '#6B6B6B',
        line: '#D9D9D6',
      },
    },
  },
  plugins: [],
};
