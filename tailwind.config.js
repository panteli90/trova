/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0fdfc',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#0c1f1d',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        dark: '#0a1c1a',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'hero-mesh': `
          radial-gradient(ellipse at 15% 40%, rgba(20,184,166,0.25) 0%, transparent 55%),
          radial-gradient(ellipse at 85% 20%, rgba(245,158,11,0.12) 0%, transparent 45%),
          radial-gradient(ellipse at 55% 90%, rgba(13,148,136,0.18) 0%, transparent 50%),
          radial-gradient(ellipse at 95% 70%, rgba(20,184,166,0.10) 0%, transparent 40%)
        `,
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite 2s',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
