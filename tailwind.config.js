/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                retro: {
                    cream: 'var(--color-cream)',
                    chocolate: 'var(--color-chocolate)',
                    yellow: 'var(--color-yellow)',
                    red: 'var(--color-red)',
                }
            },
            fontFamily: {
                display: ['"Abril Fatface"', 'cursive'],
                body: ['Montserrat', 'sans-serif'],
            },
            borderRadius: {
                '4xl': '2rem',
            },
            boxShadow: {
                'neo': '6px 6px 0px 0px #4B2C20',
            }
        },
    },
    plugins: [],
}
