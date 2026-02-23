import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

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
                primary: "#c20c0c",
                "background-light": "#f8f5f5",
                "background-dark": "#221010",
                "surface-dark": "#27272A",
                "card-dark": "#0F0F10"
            },
            fontFamily: {
                display: ["Domine", "serif"],
                body: ["Inter", "sans-serif"]
            },
            borderRadius: {
                DEFAULT: "0.5rem",
                lg: "1rem",
                xl: "1.5rem",
                full: "9999px"
            }
        },
    },
    plugins: [
        forms,
        containerQueries
    ],
}
