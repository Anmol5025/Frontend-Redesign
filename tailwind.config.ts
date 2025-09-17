import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom color extensions for luxury theme
        'luxury-gold': 'var(--luxury-gold)',
        'luxury-gold-light': 'var(--luxury-gold-light)',
        'luxury-gold-dark': 'var(--luxury-gold-dark)',
        'luxury-bronze': 'var(--luxury-bronze)',
        'luxury-platinum': 'var(--luxury-platinum)',
        'luxury-emerald': 'var(--luxury-emerald)',
        'luxury-emerald-dark': 'var(--luxury-emerald-dark)',
      },
      fontFamily: {
        'luxury-serif': ['var(--font-playfair-display)', 'serif'],
        'modern-sans': ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'premium-gradient': 'var(--premium-gradient)',
        'premium-gradient-subtle': 'var(--premium-gradient-subtle)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
  darkMode: "class",
};

export default config;