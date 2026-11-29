/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: '#08090C',
        charcoal: '#111318',
        surface: '#161922',
        borderGlow: 'rgba(255, 255, 255, 0.08)',
        electric: '#70A5FF',
        cyberCyan: '#00E5FF',
        neonGreen: '#00FF66',
        neonPurple: '#A855F7',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px rgba(112, 165, 255, 0.2)' },
          '100%': { boxShadow: '0 0 35px rgba(0, 229, 255, 0.5)' },
        }
      }
    },
  },
  plugins: [],
}
