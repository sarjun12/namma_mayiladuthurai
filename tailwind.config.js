/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Legacy (kept for safety)
        saffron: '#d69e2e',
        gold: '#744210',
        templeRed: '#b5361a',
        cream: '#f8f4e3',
        darkGold: '#7c5c3a',
        // Delta Green palette
        paddyGreen:  '#2d6a4f',
        leafGreen:   '#40916c',
        forestGreen: '#1b4332',
        sprout:      '#74c69d',
        riverBlue:   '#1a6b8a',
        earthBrown:  '#7c5c3a',
        sandCream:   '#f8f4e3',
        riceWhite:   '#fefdf8',
        sunGold:     '#e9a825',
        mintLight:   '#d1fae5',
        dividerGreen:'#b7e4c7',
      },
      fontFamily: {
        tamil: ["'Noto Sans Tamil'", 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'ticker': 'ticker 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        ticker: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
