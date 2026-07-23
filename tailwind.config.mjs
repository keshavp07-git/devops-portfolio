/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        apple: {
          bg: '#f5f5f7',
          darkBg: '#000000',
          darkSurface: '#1c1c1e',
          darkCard: 'rgba(28, 28, 30, 0.82)',
          subtle: '#fbfbfd',
          darkSubtle: '#0a0a0c',
          card: 'rgba(255, 255, 255, 0.82)',
          blue: '#0071e3',
          darkBlue: '#0a84ff',
          blueHover: '#0077ed',
          dark: '#1d1d1f',
          lightText: '#f5f5f7',
          gray: '#86868b',
          darkGray: '#98989d',
          lightGray: '#e8e8ed',
          border: 'rgba(0, 0, 0, 0.08)',
          darkBorder: 'rgba(255, 255, 255, 0.12)',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Display',
          'SF Pro Text',
          'Helvetica Neue',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        'apple-sm': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'apple-md': '0 4px 20px -2px rgba(0, 0, 0, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        'apple-lg': '0 12px 32px -4px rgba(0, 0, 0, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.03)',
        'apple-dark-lg': '0 12px 32px -4px rgba(0, 0, 0, 0.6)',
        'glass-hover': '0 20px 40px -10px rgba(0, 113, 227, 0.12), 0 0 1px 1px rgba(0, 113, 227, 0.1)',
      },
      backdropBlur: {
        apple: '20px',
      },
    },
  },
  plugins: [],
};
