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
        // Vibrant Top-Rated Agency Color System
        navy: {
          DEFAULT: '#0B132B',
          dark: '#050814',
          deep: '#0F172A',
          light: '#1E293B',
          surface: '#162038',
        },
        royal: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          light: '#3B82F6',
          vibrant: '#1D49F1',
          subtle: '#EFF6FF',
        },
        indigo: {
          DEFAULT: '#4F46E5',
          light: '#6366F1',
          subtle: '#EEF2FF',
        },
        purple: {
          DEFAULT: '#8B5CF6',
          vibrant: '#A855F7',
          deep: '#7C3AED',
          subtle: '#FAF5FF',
        },
        cyan: {
          DEFAULT: '#06B6D4',
          light: '#22D3EE',
          glow: '#0EA5E9',
          subtle: '#ECFEFF',
        },
        rose: {
          DEFAULT: '#F43F5E',
          vibrant: '#FB7185',
          subtle: '#FFF1F2',
        },
        emerald: {
          DEFAULT: '#10B981',
          light: '#34D399',
          subtle: '#ECFDF5',
        },
        amber: {
          DEFAULT: '#F59E0B',
          light: '#FBBF24',
          subtle: '#FFFBEB',
        },
        sky: {
          DEFAULT: '#38BDF8',
          light: '#7DD3FC',
          glow: 'rgba(56, 189, 248, 0.25)',
        },
        ink: {
          DEFAULT: '#0F172A',
          pure: '#030712',
          subtle: '#1E293B',
          muted: '#334155',
        },
        warm: {
          DEFAULT: '#F8FAFC',
          light: '#FFFFFF',
          dark: '#F1F5F9',
          border: '#E2E8F0',
        },
        softGrey: {
          DEFAULT: '#94A3B8',
          light: '#E2E8F0',
          dark: '#64748B',
        },
        lightBg: '#F8FAFC',
        surfaceBorder: '#E2E8F0',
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
        'editorial': '0 25px 50px -12px rgba(11, 19, 43, 0.1)',
        'editorial-hover': '0 35px 70px -15px rgba(11, 19, 43, 0.18)',
        'premium': '0 20px 40px -15px rgba(11, 19, 43, 0.08)',
        'card-vibrant': '0 20px 45px -15px rgba(11, 19, 43, 0.1), 0 0 0 1px rgba(226, 232, 240, 0.9)',
        'card-vibrant-hover': '0 30px 60px -15px rgba(37, 99, 235, 0.22), 0 0 0 1.5px rgba(37, 99, 235, 0.4)',
        'glow-royal': '0 0 50px -5px rgba(37, 99, 235, 0.45)',
        'glow-purple': '0 0 50px -5px rgba(168, 85, 247, 0.45)',
        'glow-cyan': '0 0 50px -5px rgba(6, 182, 212, 0.45)',
        'glow-rose': '0 0 50px -5px rgba(244, 63, 94, 0.45)',
        'glow-emerald': '0 0 50px -5px rgba(16, 185, 129, 0.45)',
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
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-slow': 'marquee 45s linear infinite',
        'marquee-reverse': 'marqueeReverse 30s linear infinite',
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 5s ease-in-out infinite',
        blob: 'blob 8s infinite',
      },
    },
  },
  plugins: [],
};
