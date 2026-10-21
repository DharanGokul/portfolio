/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'Space Grotesk', 'sans-serif'],
        serif: ['Instrument Serif', 'Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'Space Mono', 'monospace'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      colors: {
        obsidian: '#0c0b09',
        card: '#171512',
        vermilion: '#ff3e1d',
        lime: '#d4ff33',
        alabaster: '#f4f0ea',
        sand: '#e2d9c8',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
