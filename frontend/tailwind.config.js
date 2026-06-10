/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#008037', // SIBM Green
          light: '#00A848',
          dark: '#006129',
        },
        accent: {
          red: '#E30613', // SIBM Red
          light: '#FFEBEC',
        },
        neutral: {
          900: '#050A08', // Darkest green-neutral
          800: '#1A2421',
          100: '#F8FAF9',
        },
        status: {
          success: '#008037',
          warning: '#F59E0B',
          danger: '#E30613',
          info: '#3B82F6',
        }
      },
      backgroundImage: {
        'premium-gradient': 'linear-gradient(135deg, #008037 0%, #1E2D2A 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
      },
      borderRadius: {
        'custom': '12px',
      },
      boxShadow: {
        'custom': '0 1px 4px rgba(0,0,0,.07)',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}
