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
        // Primary brand colors (Halo Lab / AWSMD / Lighthouse Digital)
        cream: {
          DEFAULT: '#F5F0E8',
          canvas: '#F5F0E8',
          light: '#FAF9F6',
          border: '#E8E1D5',
        },
        warmWhite: {
          DEFAULT: '#FAF9F6',
          surface: '#FFFFFF',
        },
        deepBlack: {
          DEFAULT: '#151515',
          pure: '#0F0F0F',
          surface: '#1A1A1A',
        },
        charcoal: {
          DEFAULT: '#242424',
          light: '#2E2E2E',
          surface: '#333333',
        },
        // Accent colors
        vibrantYellow: {
          DEFAULT: '#FFFF00',
          hover: '#E6E600',
          light: '#FFFF80',
        },
        royalBlue: {
          DEFAULT: '#0000FF',
          hover: '#0000CC',
          light: '#3333FF',
        },
        softSkyBlue: {
          DEFAULT: '#8080FF',
          light: '#CCCCFF',
        },
        // Backward-compatibility aliases for existing components
        royal: {
          DEFAULT: '#0000FF',
          hover: '#0000CC',
          light: '#3333FF',
          subtle: '#E6E6FF',
        },
        ink: {
          DEFAULT: '#151515',
          pure: '#0F0F0F',
          subtle: '#242424',
          muted: '#666666',
        },
        warm: {
          DEFAULT: '#F5F0E8',
          light: '#FAF9F6',
          dark: '#E8E1D5',
          border: '#E2DACE',
        },
        softGrey: {
          DEFAULT: '#888888',
          light: '#E8E1D5',
          dark: '#555555',
        },
        emerald: {
          DEFAULT: '#10B981',
          light: '#34D399',
          subtle: '#ECFDF5',
        },
        navy: {
          DEFAULT: '#0F172A',
          dark: '#020617',
          light: '#1E293B',
        },
        sky: {
          DEFAULT: '#38BDF8',
          light: '#7DD3FC',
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
        widestEditorial: '0.12em',
      },
      boxShadow: {
        'clean': '0 2px 10px rgba(21, 21, 21, 0.04)',
        'clean-card': '0 4px 20px -2px rgba(21, 21, 21, 0.06), 0 0 0 1px rgba(21, 21, 21, 0.05)',
        'clean-hover': '0 16px 36px -4px rgba(21, 21, 21, 0.12), 0 0 0 1px rgba(21, 21, 21, 0.12)',
        'yellow-glow': '0 10px 30px -5px rgba(255, 255, 0, 0.4)',
        'blue-glow': '0 10px 30px -5px rgba(0, 0, 255, 0.35)',
        'glow-royal': '0 10px 25px -5px rgba(0, 0, 255, 0.3)',
        'card': '0 2px 12px rgba(15, 23, 42, 0.04)',
        'premium': '0 12px 32px -8px rgba(15, 23, 42, 0.08)',
        'premium-hover': '0 20px 44px -10px rgba(15, 23, 42, 0.14)',
        'black-card': '0 20px 45px -10px rgba(0, 0, 0, 0.5)',
      },
      borderRadius: {
        '2.5xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
        '5xl': '40px',
      },
    },
  },
  plugins: [],
};
