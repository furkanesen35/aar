/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Color palette extracted from the image
        primary: {
          dark: '#1e3a5f',    // Dark blue (header/hero background)
          DEFAULT: '#2c4a6e', // Medium dark blue
          light: '#3d5a80',   // Lighter blue
        },
        accent: {
          DEFAULT: '#5b9aa0', // Teal/light blue (buttons)
          hover: '#4a8a90',   // Darker teal for hover
        },
        neutral: {
          light: '#f5f5f5',   // Light gray background
          DEFAULT: '#e0e0e0', // Gray
          dark: '#333333',    // Dark text
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
