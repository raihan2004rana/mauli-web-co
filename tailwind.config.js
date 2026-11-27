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
        // Awwwards Editorial Palette
        ink: {
          DEFAULT: '#101010',
          pure: '#0A0A0A',
          subtle: '#171717',
          muted: '#262626',
        },
        warm: {
          DEFAULT: '#F5F3EE',
          light: '#FAF9F5',
          dark: '#EAE6DD',
          border: '#DDD8CE',
        },
        royal: {
          DEFAULT: '#245BDB',
          hover: '#1B4BC2',
          light: '#3D73EE',
          subtle: '#EEF3FF',
        },
        softGrey: {
          DEFAULT: '#B8B8B3',
          light: '#E5E3DC',
          dark: '#767672',
        },
        // Legacy backward compatibility for admin & utilities
        navy: {
          DEFAULT: '#101010',
          dark: '#0A0A0A',
          light: '#1B3F7D',
          surface: '#153266',
        },
        sky: {
          DEFAULT: '#60A5FA',
          light: '#93C5FD',
          glow: 'rgba(36, 91, 219, 0.15)',
        },
        lightBg: '#F5F3EE',
        surfaceBorder: '#E5E3DC',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        heading: ['Manrope', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.025em',
        widestEditorial: '0.15em',
      },
      boxShadow: {
        'editorial': '0 25px 50px -12px rgba(16, 16, 16, 0.08)',
        'editorial-hover': '0 35px 70px -15px rgba(16, 16, 16, 0.16)',
        'premium': '0 20px 40px -15px rgba(16, 16, 16, 0.08)',
        'glow-royal': '0 0 40px -5px rgba(36, 91, 219, 0.35)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-slow': 'marquee 45s linear infinite',
        'marquee-reverse': 'marqueeReverse 30s linear infinite',
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
