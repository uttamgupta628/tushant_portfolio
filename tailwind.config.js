/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050403',
        panel: '#0c0a07',
        gold: {
          50: '#FFF7E0',
          200: '#FFE29A',
          300: '#FFD27A',
          400: '#F7B93E',
          500: '#F0A81C',
          600: '#C98508',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-grad': 'linear-gradient(180deg,#FFD98A 0%,#F5B83D 55%,#E69A12 100%)',
        'gold-text': 'linear-gradient(90deg,#FFE29A 0%,#F5B83D 60%,#E8A21A 100%)',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(245,168,28,0.55)',
        'glow-sm': '0 0 22px -6px rgba(245,168,28,0.5)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        floatSlow: { '0%,100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-10px) rotate(1.5deg)' } },
        shimmer: { '0%': { transform: 'translateX(-120%)' }, '100%': { transform: 'translateX(220%)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        pulseGlow: { '0%,100%': { opacity: '.55' }, '50%': { opacity: '1' } },
        wave: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'floatSlow 7s ease-in-out infinite',
        shimmer: 'shimmer 3.2s ease-in-out infinite',
        spinSlow: 'spinSlow 24s linear infinite',
        pulseGlow: 'pulseGlow 3.5s ease-in-out infinite',
        wave: 'wave 14s linear infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
