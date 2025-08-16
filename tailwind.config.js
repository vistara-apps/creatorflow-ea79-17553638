
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 100%, 50%)',
        accent: 'hsl(170, 100%, 50%)',
        bg: 'hsl(220, 30%, 12%)',
        surface: 'hsl(220, 30%, 15%)',
        'text-primary': 'hsl(220, 10%, 95%)',
        'text-secondary': 'hsl(220, 10%, 70%)',
        border: 'hsl(220, 30%, 20%)',
      },
      spacing: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(220, 30%, 12%, 0.2)',
        modal: '0 16px 48px hsla(220, 30%, 12%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 150ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 150ms cubic-bezier(0.22,1,0.36,1)',
        'scale-in': 'scaleIn 100ms cubic-bezier(0.22,1,0.36,1)',
      },
      fontFamily: {
        display: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
