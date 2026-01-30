
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        navy: {
          deep: '#0A1628', // Primary dark
          mid: '#1E3A5F',  // Secondary
        },
        steel: {
          DEFAULT: '#64748B', // Text secondary
          light: '#94A3B8',
        },
        blue: {
          royal: '#2563EB', // Accent
        },
        teal: {
          DEFAULT: '#0D9488', // Gradient end
        },
        off: {
          white: '#F8FAFC', // Subtle backgrounds
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #0A1628 0%, #2563EB 60%, #0D9488 100%)',
        'gradient-brand-hover': 'linear-gradient(135deg, #112340 0%, #3B82F6 60%, #14B8A6 100%)',
        'gradient-subtle': 'linear-gradient(to right, #F8FAFC, #F1F5F9)',
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'lift': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}
