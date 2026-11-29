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
          DEFAULT: 'hsl(215, 80%, 48%)',
          hover: 'hsl(215, 80%, 42%)',
          light: 'hsl(215, 80%, 96%)',
          subtle: 'hsl(215, 80%, 92%)',
          dark: 'hsl(215, 80%, 36%)',
        },
        sidebar: {
          bg: '#141722',
          active: '#212638',
          border: '#23283b',
          muted: '#7a849e',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      }
    },
  },
  plugins: [],
}
