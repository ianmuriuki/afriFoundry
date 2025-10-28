/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        secondary: '#0A2540',
        bg: 'rgba(255, 255, 255, 1)',
        neutral: '#f8fafce4',
      },
      fontFamily: {
        sohne: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'golden': '1.618rem',
        'golden-2': '2.618rem',
        'golden-3': '4.236rem',
      },
      boxShadow: {
        'warm': '0 4px 12px rgba(255,107,53,0.15)',
        'soft': '0 2px 8px rgba(10,37,64,0.08)',
      },
    },
  },
  plugins: [],
};
