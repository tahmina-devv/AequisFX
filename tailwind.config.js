/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0F17',
        ink: '#f8f9fa',
        card: '#ffffff',
        'card-soft': '#f8f9fa',
        line: '#dee2e6',
        mint: '#10B981',
        'mint-dim': '#059669',
        'mint-dark': '#047857',
        'mint-soft': '#ecfdf5',
        primary: '#212529',
        secondary: '#6c757d',
        neg: '#dc2626',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.06)',
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.08)',
        lift: '0 12px 32px rgba(16, 185, 129, 0.14), 0 6px 16px rgba(15, 23, 42, 0.10)',
      },
    },
  },
  plugins: [],
};
