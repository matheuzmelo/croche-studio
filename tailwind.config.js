/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        babypink: '#FFDFE5',
        lavender: '#E6E1FA',
        mint: '#D9F2E6',
        butter: '#FDF3C7',
        slateDark: '#2D3748',
        slateCard: '#3A4657',
        // vibrant pastels for dark contrast
        pinkPop: '#FF9EB5',
        lavPop: '#B9A7FF',
        mintPop: '#7EE3B0',
        butterPop: '#FFE07A',
      },
      fontFamily: {
        cozy: ['"Quicksand"', '"Nunito"', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(0,0,0,0.06)',
        softDark: '0 8px 30px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
}
