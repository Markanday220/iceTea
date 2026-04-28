/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tea-mint': '#d4f5e2',
        'tea-sage': '#a8d5b5',
        'tea-forest': '#2d6a4f',
        'tea-emerald': '#1b4332',
        'tea-peach': '#fde8c8',
        'tea-amber': '#f4a261',
        'tea-lemon': '#f8f3e3',
        'tea-cream': '#fefdf8',
        'tea-ice': '#e8f4fd',
        'tea-sky': '#bde0fe',
        'tea-teal': '#4a9e8e',
        'tea-dark': '#1a2e1f',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        accent: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'fadeInUp': 'fadeInUp 0.8s cubic-bezier(0.22,1,0.36,1) forwards',
      },
      lineClamp: {
        3: '3',
        4: '4',
      },
    },
  },
  plugins: [],
}
