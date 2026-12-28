import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FCFBF8',
          100: '#F6F3EC',
          200: '#ECE6DA',
          300: '#DDD4C3',
          400: '#C5B8A1',
        },
        teal: {
          50: '#ECF7F7',
          100: '#D1ECEC',
          200: '#A5D9DA',
          300: '#6EC0C2',
          400: '#3CA3A6',
          500: '#218285',
          600: '#1B6E72',
          700: '#16595D',
          800: '#13474B',
          900: '#0F3639',
        },
        ink: {
          900: '#142426',
          700: '#35494B',
          500: '#5D6E70',
          400: '#859394',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -8px rgba(20, 36, 38, 0.08)',
        card: '0 14px 36px -10px rgba(20, 36, 38, 0.11)',
        float: '0 18px 44px -10px rgba(20, 36, 38, 0.16)',
        teal: '0 12px 28px -6px rgba(27, 110, 114, 0.36)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.625rem',
        '4xl': '2rem',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        gentleFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'gentle-float': 'gentleFloat 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
