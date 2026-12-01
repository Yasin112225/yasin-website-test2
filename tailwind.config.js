/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#080808',
          raised: '#111111',
          surface: '#171717',
        },
        line: '#292929',
        accent: {
          DEFAULT: '#9E0300',
          soft: '#C32626',
        },
        paper: '#F2F2F2',
        mist: '#A1A1A1',
        muted: '#737373',
      },
      fontFamily: {
        sans: ['Manrope', 'Vazirmatn', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Vazirmatn', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        fa: ['Vazirmatn', 'Manrope', 'ui-sans-serif', 'sans-serif'],
        body: ['Manrope', 'Vazirmatn', 'ui-sans-serif', 'sans-serif'],
      },
      maxWidth: {
        shell: '1240px',
      },
      borderRadius: {
        card: '6px',
        control: '6px',
      },
      transitionTimingFunction: {
        cinemax: 'cubic-bezier(0.22, 1, 0.36, 1)',
        swifter: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        250: '250ms',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.35s ease-out both',
      },
    },
  },
  plugins: [],
}
