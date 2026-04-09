/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        primary: ['Geist', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
      },
      colors: {
        bg: '#0A0A0A',
        surface: '#111111',
        border: '#222222',
        text: '#FAFAFA',
        muted: '#666666',
        accent: '#E8622A',
        'accent-hover': '#CC4E00',
      },
    },
  },
  plugins: [],
};
