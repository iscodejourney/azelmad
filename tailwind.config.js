/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx,vue}",
    "./pages/**/*.{html,js,jsx,ts,tsx,vue}",
    "./components/**/*.{html,js,jsx,ts,tsx,vue}",
  ],
  theme: {
    extend: {
      colors: {
        // Black variants
        'pure-black': '#000000',
        'rich-black': '#0D1117',
        'charcoal': '#1C1C1E',
        'dark-gray': '#2C2C2E',
        'medium-gray': '#48484A',
        
        // Light variants
        'pure-white': '#FFFFFF',
        'off-white': '#FAFAFA',
        'light-gray': '#F2F2F7',
        'soft-gray': '#E5E5EA',
        'warm-white': '#FFF8F0',
        
        // Accent colors for creative touch
        'accent-silver': '#C7C7CC',
        'accent-platinum': '#E8E8ED',
        'subtle-blue': '#007AFF',
        'subtle-purple': '#5856D6',
      },
      fontFamily: {
        'display': ['Bebas Neue', 'Impact', 'sans-serif'],
        'title': ['Montserrat', 'Helvetica', 'sans-serif'],
        'body': ['Roboto', 'Arial', 'sans-serif'],
        'status': ['Orbitron', 'Courier New', 'monospace'],
        'system': ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      fontSize: {
        // Standard sizes
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
        
        // Space-themed display sizes
        'space-hero': ['6rem', { lineHeight: '0.9', letterSpacing: '0.1em' }],
        'space-display': ['4.5rem', { lineHeight: '1', letterSpacing: '0.05em' }],
        'space-title': ['3rem', { lineHeight: '1.1', letterSpacing: '0.025em' }],
        'space-subtitle': ['1.5rem', { lineHeight: '1.3', letterSpacing: '0.05em' }],
        
        // Digital/Tech sizes
        'digital-large': ['2.5rem', { lineHeight: '1.2', letterSpacing: '0.1em' }],
        'digital-medium': ['1.25rem', { lineHeight: '1.4', letterSpacing: '0.05em' }],
        'digital-small': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.1em' }],
      },
      letterSpacing: {
        'tightest': '-0.075em',
        'tighter': '-0.05em',
        'tight': '-0.025em',
        'normal': '0',
        'wide': '0.025em',
        'wider': '0.05em',
        'widest': '0.1em',
        'mega': '0.25em',
        
        // Space/Tech specific spacing
        'space': '0.15em', // For space-themed text
        'digital': '0.08em', // For digital displays
        'tech': '0.03em', // For tech interfaces
      },
      fontWeight: {
        'hairline': 100,
        'thin': 200,
        'light': 300,
        'normal': 400,
        'medium': 500,
        'semibold': 600,
        'bold': 700,
        'extrabold': 800,
        'black': 900,
      },
      // Rest of your existing configuration...
      spacing: {
        '18': '4.5rem',
        '72': '18rem',
        '84': '21rem',
        '96': '24rem',
        '128': '32rem',
        '144': '36rem',
        'section': '6rem',
        'element': '2rem',
        'tight': '0.5rem',
        'loose': '3rem',
      },
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',
        'DEFAULT': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        'full': '9999px',
        'subtle': '0.1875rem',
        'soft': '0.625rem',
        'rounded': '1.25rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'strong': '0 10px 50px -12px rgba(0, 0, 0, 0.25)',
        'elegant': '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
        'floating': '0 5px 20px rgba(0, 0, 0, 0.08)',
        'light-soft': '0 2px 15px -3px rgba(0, 0, 0, 0.03), 0 10px 20px -2px rgba(0, 0, 0, 0.02)',
        'light-medium': '0 4px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02)',
        
        // Glowing effects for space theme
        'glow-blue': '0 0 20px rgba(0, 122, 255, 0.3)',
        'glow-purple': '0 0 20px rgba(88, 86, 214, 0.3)',
        'glow-white': '0 0 15px rgba(255, 255, 255, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'text-glow': 'textGlow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0, 122, 255, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 122, 255, 0.6)' },
        },
        textGlow: {
          '0%': { textShadow: '0 0 5px rgba(0, 122, 255, 0.5)' },
          '100%': { textShadow: '0 0 20px rgba(0, 122, 255, 0.8), 0 0 30px rgba(0, 122, 255, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}