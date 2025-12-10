/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: "#0052FF", // Vibrant Tech Blue
                secondary: "#38bdf8", // Sky 400
                dark: "#1a1a1a",
                light: "#ffffff",
                paper: "#f3f4f6",
            },
            fontFamily: {
                mono: ['"JetBrains Mono"', 'monospace'], // Defaulting everything to Mono for that distinct look
                sans: ['"JetBrains Mono"', 'monospace'], // Overriding sans to force the aesthetic
            },
            backgroundImage: {
                'grid-pattern': "linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)",
            },
            animation: {
                'cursor': 'cursor .75s step-end infinite',
                'fade-in': 'fadeIn 0.5s ease-out forwards',
            },
            keyframes: {
                cursor: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                }
            }
        },
    },
    plugins: [],
}
