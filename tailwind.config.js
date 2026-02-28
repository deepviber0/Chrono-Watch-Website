/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                orbitron: ['Orbitron', 'sans-serif'],
                inter: ['Inter', 'sans-serif'],
            },
            colors: {
                background: '#050508',
                'primary-glow': '#3b82f6',
                accent: '#7c3aed',
                highlight: '#ec4899',
                textPrimary: '#f1f5f9',
            },
        },
    },
    plugins: [],
}
