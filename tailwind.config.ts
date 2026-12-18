import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Cormorant Garamond Fallback"', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', '"Cormorant Garamond Fallback"', 'cursive'],
        arabic: ['"Amiri"', '"Amiri Fallback"', 'Georgia', 'serif'],
        'arabic-logo': ['"Gulzar"', '"Gulzar Fallback"', '"Amiri"', '"Amiri Fallback"', 'serif'],
        'arabic-accent': ['"Gulzar"', '"Gulzar Fallback"', '"Amiri"', '"Amiri Fallback"', 'serif'],
      },
      colors: {
        ivory: '#FBF8F3',
        sand: '#F1EADF',
        stone: '#E6DDD0',
        umber: '#3A2D24',
        ink: '#2B211B',
        gold: '#B8935A',
        'gold-text': '#8A6A3A',
        'gold-light': '#DFC496',
      },
    },
  },
};

export default config;
