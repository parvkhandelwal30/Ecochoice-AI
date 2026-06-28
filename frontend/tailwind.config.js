/** @type {import('tailwindcss').Config} */

export default {

    darkMode: "class",

    content: [

        "./index.html",

        "./src/**/*.{js,ts,jsx,tsx}",

    ],

    theme: {

        extend: {

            colors: {

                primary: "#15803d",

                secondary: "#16a34a",

                background: "#f3f4f6",

                darkBackground: "#111827",

                darkCard: "#1f2937",

            },

        },

    },

    plugins: [],

};