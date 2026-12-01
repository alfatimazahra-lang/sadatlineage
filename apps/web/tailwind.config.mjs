/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: { /* your olive scale */ },
        gold: { /* your gold scale */ },
        olive: { dark: '#2F362C', primary: '#4A5446', mid: '#687463', soft: '#E3E8DF', light: '#F0F4ED' },
        cream: { DEFAULT: '#F5F2EB', card: '#FAF8F4', white: '#FFFFFF' },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        arabic: ['Amiri', 'serif'],
        urdu: ['Noto Nastaliq Urdu', 'Amiri', 'serif'],
      },
      borderRadius: { xl: '20px', lg: '14px', md: '10px' },
      boxShadow: { soft: '0 8px 24px rgba(47,54,44,.05)', card: '0 12px 32px rgba(47,54,44,.08)' },
    },
  },
  plugins: [],
}
