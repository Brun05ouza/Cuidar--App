// Tailwind CSS Configuration
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#1dc962",
        "background-light": "#f6f8f7",
        "background-dark": "#112117",
        "text-light": "#111714",
        "text-dark": "#f6f8f7",
        "text-muted-light": "#648772",
        "text-muted-dark": "#a0b5a9",
        "card-light": "#ffffff",
        "card-dark": "#1a2c22",
        "border-light": "#dce5df",
        "border-dark": "#2c3e34",
        "surface-light": "#ffffff",
        "surface-dark": "#1a2c20",
        "surface-subtle-light": "#f0f4f2",
        "surface-subtle-dark": "#243a2c",
        "subtext-light": "#648772",
        "subtext-dark": "#9ab8a7"
      },
      fontFamily: {
        display: ["Inter", "sans-serif"]
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        full: "9999px"
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'pulse-gentle': 'pulseGentle 2s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        pulseGentle: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' }
        }
      }
    },
  },
}