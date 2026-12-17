import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#3068AB',
          light: '#5B8BC6',
          lighter: '#8DADE0',
          dark: '#1F4675'
        },
        wara: {
          DEFAULT: '#3068AB',
          50: '#F0F5FA',
          100: '#E1EBF5',
          200: '#C3D7EB',
          300: '#A5C3E1',
          400: '#5B8BC6',
          500: '#3068AB',
          600: '#1F4675',
          700: '#153053'
        }
      },
      spacing: {
        '2xs': '0.25rem',
        '3xs': '0.125rem'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        }
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-in'
      }
    }
  },
  plugins: []
};

export default config;