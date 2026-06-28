import { useEffect, useState } from "react";

export default function ThemeToggle() {

    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {

        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark") {

            document.documentElement.classList.add("dark");
            setDarkMode(true);

        } else {

            document.documentElement.classList.remove("dark");
            setDarkMode(false);

        }

    }, []);

    const toggleTheme = () => {

        setDarkMode((prev) => {

            const newTheme = !prev;

            if (newTheme) {

                document.documentElement.classList.add("dark");
                localStorage.setItem("theme", "dark");

            } else {

                document.documentElement.classList.remove("dark");
                localStorage.setItem("theme", "light");

            }

            return newTheme;

        });

    };

    return (

        <button
            onClick={toggleTheme}
            className="w-11 h-11 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center text-xl"
        >
            {darkMode ? "☀️" : "🌙"}
        </button>

    );

}