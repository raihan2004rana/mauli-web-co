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
        // Cream & White Palette with Deep Graphite Accents (Lighthouse Digital & AWSMD)
        cream: {
          DEFAULT: '#FAF8F5',
          canvas: '#FAF8F5',
          50: '#FDFCFB',
          100: '#FAF8F5',
          200: '#F4EFE6',
          300: '#EAE3D6',
          border: '#E8E4DA',
          card: '#FFFFFF',
        },
        graphite: {
          DEFAULT: '#0D0D0D',
          pure: '#000000',
          dark: '#141414',
          subtle: '#262626',
          muted: '#666666',
          light: '#8C8C8C',
          faint: '#A6A6A6',
        },
        royal: {
          DEFAULT: '#1A56DB',
          hover: '#1344B5',
          light: '#2563EB',
          subtle: '#EFF4FF',
        },
        ink: {
          DEFAULT: '#0D0D0D',
          pure: '#000000',
          subtle: '#1C1C1C',
          muted: '#525252',
        },
        warm: {
          DEFAULT: '#FAF8F5',
          light: '#FFFFFF',
          dark: '#F3EFE6',
          border: '#E8E4DA',
        },
        softGrey: {
          DEFAULT: '#8C8C8C',
          light: '#E8E4DA',
          dark: '#525252',
        },
        emerald: {
          DEFAULT: '#059669',
          light: '#10B981',
          subtle: '#ECFDF5',
        },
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
        'clean': '0 2px 10px rgba(0, 0, 0, 0.03)',
        'clean-card': '0 4px 20px -2px rgba(13, 13, 13, 0.05), 0 0 0 1px rgba(0, 0, 0, 0.05)',
        'clean-hover': '0 12px 32px -4px rgba(13, 13, 13, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.08)',
        'clean-dropdown': '0 20px 40px -8px rgba(0, 0, 0, 0.12)',
        'pill': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'editorial': '0 20px 40px -15px rgba(0, 0, 0, 0.06)',
        'editorial-hover': '0 30px 60px -15px rgba(0, 0, 0, 0.12)',
        'glow-royal': '0 10px 25px -5px rgba(26, 86, 219, 0.25)',
      },
      borderRadius: {
        '2.5xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
        '5xl': '40px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
};
