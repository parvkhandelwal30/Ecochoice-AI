export default function Hero() {
    return (
        <section className="bg-gradient-to-r from-green-100 via-white to-green-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">

            <div className="max-w-7xl mx-auto py-20 px-6 text-center">

                <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 dark:text-white leading-tight transition-colors duration-300">

                    Shop Smarter.

                    <span className="block mt-3 text-green-700 dark:text-green-400">

                        Shop Sustainably.

                    </span>

                </h1>

                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mt-8 max-w-3xl mx-auto leading-relaxed transition-colors duration-300">

                    Discover eco-friendly alternatives powered by AI. Compare products based on
                    semantic similarity, sustainability, customer ratings, and intelligent
                    recommendation modes to make smarter purchasing decisions.

                </p>

                <div className="flex flex-wrap justify-center gap-4 mt-12">

                    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl px-6 py-4 transition-all duration-300">

                        <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">

                            25K+

                        </h3>

                        <p className="text-gray-600 dark:text-gray-300">

                            Products

                        </p>

                    </div>

                    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl px-6 py-4 transition-all duration-300">

                        <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">

                            5

                        </h3>

                        <p className="text-gray-600 dark:text-gray-300">

                            AI Modes

                        </p>

                    </div>

                    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl px-6 py-4 transition-all duration-300">

                        <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">

                            AI

                        </h3>

                        <p className="text-gray-600 dark:text-gray-300">

                            Recommendation Engine

                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
}