import { useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import RecommendationCard from "../components/RecommendationCard";
import Loading from "../components/Loading";
import ProductModal from "../components/ProductModal";
import CompareModal from "../components/CompareModal";
import ModeSelector from "../components/ModeSelector";

export default function Home() {

    const [product, setProduct] = useState("");
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(false);

    const [mode, setMode] = useState("balanced");

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [searchedProduct, setSearchedProduct] = useState(null);
    const [compareProduct, setCompareProduct] = useState(null);

    const searchProduct = async () => {

        if (!product.trim()) {
            alert("Please enter a product name.");
            return;
        }

        setLoading(true);

        try {

            // Fetch searched product

            const productResponse = await axios.get(
                "https://ecochoice-ai-backend.onrender.com/product",
                {
                    params: {
                        product_name: product,
                    },
                }
            );

            if (productResponse.data.success) {
                setSearchedProduct(productResponse.data.product);
            }

            // Fetch recommendations

            const response = await axios.get(
                "https://ecochoice-ai-backend.onrender.com/recommend",
                {
                    params: {
                        product_name: product,
                        n: 5,
                        mode,
                    },
                }
            );

            setRecommendations(response.data.recommendations || []);

        } catch (error) {

            console.error(error);

            alert("Unable to fetch recommendations.");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">

            <Navbar />

            <Hero />

            <div className="max-w-7xl mx-auto px-6 py-10 transition-colors duration-300">

                <SearchBar
                    product={product}
                    setProduct={setProduct}
                    onSearch={searchProduct}
                />

                <ModeSelector
                    mode={mode}
                    setMode={setMode}
                />

                {loading && (

                    <div className="mt-10 flex justify-center">

                        <Loading />

                    </div>

                )}

                {!loading && recommendations.length > 0 && (

                    <>

                        <div className="flex justify-between items-center mt-12 mb-8">

                            <h2 className="text-3xl font-bold text-gray-800 dark:text-white transition-colors duration-300">

                                Recommended Alternatives

                            </h2>

                            <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-4 py-2 rounded-full font-semibold transition-colors duration-300">

                                {recommendations.length} Products Found

                            </span>

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

                            {recommendations.map((item, index) => (

                                <RecommendationCard
                                    key={index}
                                    item={item}
                                    index={index}
                                    onView={() => setSelectedProduct(item)}
                                    onCompare={() => setCompareProduct(item)}
                                />

                            ))}

                        </div>

                    </>

                )}

                {!loading &&
                    product &&
                    recommendations.length === 0 && (

                        <div className="mt-12 text-center">

                            <h2 className="text-2xl font-semibold text-gray-600 dark:text-gray-200 transition-colors duration-300">

                                No recommendations found.

                            </h2>

                            <p className="text-gray-500 dark:text-gray-400 mt-2 transition-colors duration-300">

                                Try searching for another product.

                            </p>

                        </div>

                    )}

            </div>

            {/* Product Details Modal */}

            {selectedProduct && (

                <ProductModal
                    item={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />

            )}

            {/* Product Comparison Modal */}

            {compareProduct && searchedProduct && (

                <CompareModal
                    searchedProduct={searchedProduct}
                    recommendedProduct={compareProduct}
                    onClose={() => setCompareProduct(null)}
                />

            )}

        </div>

    );

}