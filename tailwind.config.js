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
                    pink: 'var(--color-pink)',
                    blue: 'var(--color-blue)',
                }
            },
            fontFamily: {
                display: ['"Abril Fatface"', 'cursive'],
                body: ['Montserrat', 'sans-serif'],
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '3rem',
            },
            boxShadow: {
                'neo': '6px 6px 0px 0px #4B2C20',
                'neo-lg': '8px 8px 0px 0px #4B2C20',
                'neo-xl': '12px 12px 0px 0px #4B2C20',
            },
            dropShadow: {
                'retro': '4px 4px 0px rgba(75, 44, 32, 1)',
                'retro-lg': '6px 6px 0px rgba(75, 44, 32, 1)',
                'retro-light': '4px 4px 0px #FDF5E6', // Cream shadow for dark text
                'retro-light-lg': '6px 6px 0px #FDF5E6',
            },
            animation: {
                'float-slow': 'float-slow 20s ease-in-out infinite',
                'float-reverse': 'float-reverse 25s ease-in-out infinite reverse',
                'wiggle': 'wiggle 1s ease-in-out infinite',
                'pop': 'pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
                'slide-up': 'slide-up 0.5s ease-out forwards',
                'spin-slow': 'spin 12s linear infinite',
            },
            keyframes: {
                'float-slow': {
                    '0%, 100%': { transform: 'translate(0, 0)' },
                    '25%': { transform: 'translate(50px, 50px)' },
                    '50%': { transform: 'translate(20px, 100px)' },
                    '75%': { transform: 'translate(-30px, 40px)' },
                },
                'float-reverse': {
                    '0%, 100%': { transform: 'translate(0, 0)' },
                    '33%': { transform: 'translate(-50px, -30px)' },
                    '66%': { transform: 'translate(30px, -80px)' },
                },
                'wiggle': {
                    '0%, 100%': { transform: 'rotate(-3deg)' },
                    '50%': { transform: 'rotate(3deg)' },
                },
                'pop': {
                    '0%': { transform: 'scale(0.8)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
                'slide-up': {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                }
            }
        },
    },
    plugins: [],
}
