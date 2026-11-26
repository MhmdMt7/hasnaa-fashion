import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF9F6',
        sand: '#E8E3DC',
        taupe: '#6E6762',
        espresso: '#1A1817',
        terracotta: '#9A5B4A',
        terracottaDark: '#7E4738',
        gold: '#B8935A',
        obsidian: '#121110',
        obsidianCard: '#1C1A18',
        obsidianBorder: '#2E2B27',
        ivoryText: '#F5F2EB',
        stoneText: '#A8A096',
        goldLuminous: '#D4AF7A',
      },
      fontFamily: {
        arabic: ['var(--font-cairo)', 'sans-serif'],
        sans: ['var(--font-jakarta)', 'var(--font-cairo)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'var(--font-cairo)', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
