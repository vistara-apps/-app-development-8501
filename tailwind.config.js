/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsla(210, 36%, 96%, 1)',
        accent: 'hsla(260, 100%, 60%, 1)',
        primary: 'hsla(210, 100%, 50%, 1)',
        surface: 'hsla(0, 0%, 100%, 1)',
        'text-primary': 'hsla(210, 35%, 35%, 1)',
        'text-secondary': 'hsla(210, 35%, 60%, 1)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0px 4px 12px hsla(0, 0%, 0%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'fade-in-fast': 'fadeIn 100ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}