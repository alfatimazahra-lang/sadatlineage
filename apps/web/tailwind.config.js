/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F4ED',
          100: '#E3E8DF',
          200: '#C8D1C2',
          300: '#A3B099',
          400: '#7E8C70',
          500: '#687463',
          600: '#4A5446',
          700: '#2F362C',
          800: '#1E231C',
          900: '#141812',
        },
        gold: {
          DEFAULT: '#C89D54',
          50: '#F9F3EA',
          100: '#F0E4CC',
          200: '#E1C899',
          300: '#D3AC66',
          400: '#C89D54',
          500: '#B58B44',
          600: '#9A7236',
          700: '#7D592A',
          800: '#634622',
          900: '#4D361B',
          light: '#F9F3EA',
        },
        olive: {
          dark: '#2F362C',
          primary: '#4A5446',
          mid: '#687463',
          soft: '#E3E8DF',
          light: '#F0F4ED',
        },
        cream: {
          DEFAULT: '#F5F2EB',
          card: '#FAF8F4',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        arabic: ['Amiri', 'serif'],
        urdu: ['Noto Nastaliq Urdu', 'Amiri', 'serif'],
      },
      borderRadius: {
        xl: '20px',
        lg: '14px',
        md: '10px',
      },
      boxShadow: {
        soft: '0 8px 24px rgba(47,54,44,.05)',
        card: '0 12px 32px rgba(47,54,44,.08)',
      },
    },
  },
  plugins: [],
};