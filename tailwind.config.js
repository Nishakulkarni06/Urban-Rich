/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#111827',     // Charcoal Black accent (15-20% max)
          light: '#F9FAFB',    // Subtle off-white section bg
          border: '#E5E7EB',   // Soft dividers
          gray: '#4B5563',     // Subtitles
          muted: '#9CA3AF',    // Placeholder / disabled
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Playfair Display', 'Cinzel', 'serif'],
      },
      letterSpacing: {
        widest: '.2em',
      },
      boxShadow: {
        'subtle': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'elevated': '0 10px 30px -5px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
