/** @type {import('tailwindcss').Config} */
     export default {
       darkMode: 'class',
       content: [
         "./index.html",
         "./src/**/*.{js,ts,jsx,tsx}",
       ],
       theme: {
         extend: {
           colors: {
             light: {
               background: 'rgb(var(--color-light-background) / <alpha-value>)',
               text: 'rgb(var(--color-light-text) / <alpha-value>)',
               accent: 'rgb(var(--color-light-accent) / <alpha-value>)',
               'accent-hover': 'rgb(var(--color-light-accent-hover) / <alpha-value>)',
               secondary: 'rgb(var(--color-light-secondary) / <alpha-value>)',
               highlight: 'rgb(var(--color-light-highlight) / <alpha-value>)',
               subtle: 'rgb(var(--color-light-subtle) / <alpha-value>)',
               card: 'rgb(var(--color-light-card) / <alpha-value>)',
               border: 'rgb(var(--color-light-border) / <alpha-value>)',
             },
             dark: {
               background: 'rgb(var(--color-dark-background) / <alpha-value>)',
               text: 'rgb(var(--color-dark-text) / <alpha-value>)',
               accent: 'rgb(var(--color-dark-accent) / <alpha-value>)',
               'accent-hover': 'rgb(var(--color-dark-accent-hover) / <alpha-value>)',
               secondary: 'rgb(var(--color-dark-secondary) / <alpha-value>)',
               highlight: 'rgb(var(--color-dark-highlight) / <alpha-value>)',
               subtle: 'rgb(var(--color-dark-subtle) / <alpha-value>)',
               card: 'rgb(var(--color-dark-card) / <alpha-value>)',
               border: 'rgb(var(--color-dark-border) / <alpha-value>)',
             },
           },
           fontFamily: {
             serif: ['Times New Roman', 'Georgia', 'serif'],
             sans: ['Arial', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'sans-serif'],
           },
         },
       },
       plugins: [],
     }