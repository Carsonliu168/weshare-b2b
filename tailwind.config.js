/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'navy': {
          DEFAULT: '#0B192C',
          light: '#0F2236',
          dark: '#071220',
        },
        'slate-light': '#F8FAFC',
        'gold': '#F3C623',
        'neon-blue': '#00D4FF',
        'text-dark': '#1A2B3C',
        'text-muted': '#4A5568',
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'masthead': ['Libre Baskerville', 'Georgia', 'serif'],
        'wire': ['Roboto', 'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', 'sans-serif'],
        'inter': ['Inter', 'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 45s linear infinite',
        'notice': 'notice 2.3s linear forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'expand-line': 'expandLine 1s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'grid-move': 'gridMove 20s linear infinite',
        'particle': 'particle 15s linear infinite',
      },
      keyframes: {
        marquee: {
          to: { transform: 'translateX(-50%)' },
        },
        // 停 2 秒後淡出
        notice: {
          '0%, 87%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        expandLine: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gridMove: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '50px 50px' },
        },
        particle: {
          '0%': { transform: 'translateY(100vh) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.08' },
          '90%': { opacity: '0.08' },
          '100%': { transform: 'translateY(-100vh) rotate(720deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
