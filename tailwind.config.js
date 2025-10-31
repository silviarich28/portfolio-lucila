/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: '#273c75',
        violet: '#9c88ff',
        offwhite: '#f5f6fa',
        ink: '#0f1222',
        muted: '#6b6f86',
        card: '#ffffff',
      },
      fontFamily: {
        sans: ['Poppins', 'Montserrat', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'custom': '0 10px 30px rgba(15, 18, 34, 0.08)',
        'glow': '0 0 0 6px rgba(156,136,255,0.08), 0 20px 60px rgba(39,60,117,0.12)',
        'button': '0 8px 24px rgba(39, 60, 117, 0.35)',
      },
      borderRadius: {
        'custom': '14px',
      },
      transitionDuration: {
        '600': '600ms',
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'float-reverse': 'float 9s ease-in-out infinite reverse',
        'float-slow': 'float 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
}

