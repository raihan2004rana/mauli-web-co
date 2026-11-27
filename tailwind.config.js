/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#102A56',
          dark: '#0A1C38',
          light: '#1B3F7D',
          surface: '#153266',
        },
        royal: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          light: '#3B82F6',
          subtle: '#EFF6FF',
        },
        sky: {
          DEFAULT: '#60A5FA',
          light: '#93C5FD',
          glow: 'rgba(96, 165, 250, 0.15)',
        },
        lightBg: '#F8FAFC',
        surfaceBorder: '#E2E8F0',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        heading: ['var(--font-manrope)', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 20px 40px -15px rgba(16, 42, 86, 0.08)',
        'premium-hover': '0 30px 60px -15px rgba(16, 42, 86, 0.14)',
        'glow-royal': '0 0 35px -5px rgba(37, 99, 235, 0.25)',
        'card': '0 4px 20px -2px rgba(16, 42, 86, 0.05)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #102A56 0%, #153266 50%, #0A1C38 100%)',
        'card-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
      },
    },
  },
  plugins: [],
};
