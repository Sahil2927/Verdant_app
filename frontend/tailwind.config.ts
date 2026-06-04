import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6CC08B',
          dark: '#4FA378',
        },
        mint: {
          DEFAULT: '#A7D7C5',
          dark: '#5E8F7E',
        },
        sand: {
          DEFAULT: '#F6D7A7',
          dark: '#C9A867',
        },
        ai: {
          DEFAULT: '#C9B6F2',
          dark: '#9C86D9',
        },
        surface: {
          light: '#F7FAF7',
          dark: '#1A211C',
        },
        canvas: {
          light: '#FBFDFB',
          dark: '#121712',
        },
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
