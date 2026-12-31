/** @type {import('tailwind.config').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        body: ['"Quicksand"', 'sans-serif'],
      },
      colors: {
        blush: {
          50: '#fff5f7',
          100: '#ffe4ec',
          200: '#ffc9dc',
          300: '#ff9fc0',
          400: '#ff6fa5',
          500: '#f4437e',
          600: '#d92a63',
          700: '#ad1c4d',
        },
        champagne: {
          100: '#fdf6e9',
          200: '#f7e8c8',
          300: '#eed394',
          400: '#e3b95c',
        },
        midnight: {
          700: '#2a2440',
          800: '#1e1a30',
          900: '#151225',
          950: '#0d0b18',
        },
      },
      keyframes: {
        'float-up': {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.8' },
          '100%': { transform: 'translateY(-110vh) rotate(30deg)', opacity: '0' },
        },
        'soft-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
        'twinkle': {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'firework-burst': {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '70%': { opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '0' },
        },
      },
      animation: {
        'float-up': 'float-up 7s linear forwards',
        'soft-pulse': 'soft-pulse 2.5s ease-in-out infinite',
        twinkle: 'twinkle 2.2s ease-in-out infinite',
        'fade-in': 'fade-in 0.8s ease-out both',
        'firework-burst': 'firework-burst 1.2s ease-out forwards',
      },
    },
  },
  plugins: [],
};
