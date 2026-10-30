/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Name / wordmark: Josefin Sans · headings: Comfortaa · content: Poppins · small labels: Roboto
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['Comfortaa', 'Poppins', 'sans-serif'],
        mark: ['"Josefin Sans"', 'Poppins', 'sans-serif'],
        label: ['Roboto', 'Poppins', 'sans-serif'],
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
