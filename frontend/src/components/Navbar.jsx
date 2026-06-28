import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    return (
        <nav className="bg-green-700 dark:bg-gray-900 shadow-lg transition-colors duration-300">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

                {/* Logo */}

                <div className="flex items-center gap-3">

                    <span className="text-4xl">🌱</span>

                    <div>

                        <h1 className="text-3xl font-extrabold text-white dark:text-green-400">

                            EcoChoice AI

                        </h1>

                        <p className="text-green-100 dark:text-gray-400 text-sm">

                            Sustainability-Aware Recommendation Engine

                        </p>

                    </div>

                </div>

                {/* Navigation */}

                <div className="hidden md:flex items-center gap-8 text-white font-medium">

                    <a
                        href="#"
                        className="hover:text-green-200 transition"
                    >
                        Home
                    </a>

                    <a
                        href="#recommendations"
                        className="hover:text-green-200 transition"
                    >
                        Recommendations
                    </a>

                    <a
                        href="#about"
                        className="hover:text-green-200 transition"
                    >
                        About
                    </a>

                    {/* Theme Toggle */}

                    <ThemeToggle />

                </div>

            </div>
        </nav>
    );
}