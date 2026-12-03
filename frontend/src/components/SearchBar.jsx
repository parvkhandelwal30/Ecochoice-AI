import { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function SearchBar({
    product,
    setProduct,
    onSearch,
}) {

    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const searchRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {

        function handleClickOutside(event) {

            if (
                searchRef.current &&
                !searchRef.current.contains(event.target)
            ) {
                setShowSuggestions(false);
            }

        }

        document.addEventListener("mousedown", handleClickOutside);

        return () =>
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

    }, []);

    // Fetch autocomplete suggestions
    useEffect(() => {

        if (product.trim().length < 2) {

            setSuggestions([]);
            setShowSuggestions(false);

            return;

        }

        const timer = setTimeout(async () => {

            try {

                const response = await axios.get(

                    "https://ecochoice-ai-backend.onrender.com/search-products",

                    {
                        params: {
                            query: product,
                        },
                    }

                );

                setSuggestions(response.data.products || []);
                setShowSuggestions(true);

            } catch (err) {

                console.error(err);

            }

        }, 300);

        return () => clearTimeout(timer);

    }, [product]);

    const handleSelect = (name) => {

        setProduct(name);
        setShowSuggestions(false);
        setSuggestions([]);

    };

    return (

        <div
            ref={searchRef}
            className="relative w-full max-w-5xl mx-auto"
        >

            <div className="flex gap-4">

                <input

                    type="text"

                    value={product}

                    placeholder="Search for any product..."

                    onChange={(e) => setProduct(e.target.value)}

                    className="flex-1 rounded-xl border border-gray-300 bg-white text-green-950 placeholder-green-800/60 dark:bg-gray-800 dark:text-green-200 dark:placeholder-green-400/70 p-4 text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-600"

                />

                <button

                    type="button"

                    onClick={onSearch}

                    className="bg-green-700 hover:bg-green-800 text-white px-8 rounded-xl font-semibold transition"

                >

                    Search

                </button>

            </div>

            {showSuggestions && suggestions.length > 0 && (

                <div className="absolute mt-2 w-full bg-white rounded-xl shadow-xl border z-50 overflow-hidden">

                    {suggestions.map((item, index) => (

                        <button

                            key={index}

                            type="button"

                            onClick={() => handleSelect(item)}

                            className="w-full text-left px-5 py-3 hover:bg-green-50 transition"

                        >

                            🔍 {item}

                        </button>

                    ))}

                </div>

            )}

        </div>

    );

}
