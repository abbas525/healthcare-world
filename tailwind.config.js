/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '.night'],
  content: [
    "./index.html",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/primereact/**/*.{js,ts,jsx,tsx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      'xxs': '300px',
      'xs': '414px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1200px',
      '2xl': '1536px',
    },
    container: {
      center: true,
      padding: '1rem',
    },
    fontFamily: {
      sans: ['Roboto', 'sans-serif'],
    },
    extend: { 
      colors: {
        'primary': '#447AFA',
        'body-text': '#1F1F1F',
        'page-grey': '#F5F5F5',
        'secondary-text': '#1E2022',
        'border-input': '#D2D2D2',
        'color-grey': '#8C98A4',
        'border-grey': '#E7EAF3B3',
        'bg-secondary': '#F8FAFD'
      },
      container: {
        screens: {
          'sm': '100%', 
        },
      },
    },
  },
  plugins: [],
}