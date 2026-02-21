import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'ram-gold':       '#FFD700',
        'ram-gold-dark':  '#C7A600',
        'ram-blue':       '#0047AB',
        'ram-blue-dark':  '#003380',
        'ram-blue-light': '#E8F0FE',
        'ram-navy':       '#0A1128',
      },
    },
  },
  plugins: [],
};
export default config;
