export default function CompareModal({
    searchedProduct,
    recommendedProduct,
    onClose,
}) {

    if (!searchedProduct || !recommendedProduct) return null;

    const searchedImage =
        searchedProduct.image || "/images/shopping.jpg";

    const recommendedImage =
        recommendedProduct.image || "/images/shopping.jpg";

    const cheaper =
        (recommendedProduct.price ?? Infinity) <
        (searchedProduct.price ?? Infinity);

    const betterRating =
        (recommendedProduct.rating ?? 0) >
        (searchedProduct.rating ?? 0);

    const betterEco =
        (recommendedProduct.sustainability_score ?? 0) >
        (searchedProduct.sustainability_score ?? 0);

    return (

        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-6">

            <div className="bg-white rounded-3xl shadow-2xl max-w-7xl w-full max-h-[92vh] overflow-y-auto">

                {/* Header */}

                <div className="flex justify-between items-center border-b p-6">

                    <h2 className="text-3xl font-bold text-gray-800">

                        Product Comparison

                    </h2>

                    <button
                        onClick={onClose}
                        className="text-4xl font-bold text-gray-500 hover:text-red-500"
                    >
                        ×
                    </button>

                </div>

                {/* Cards */}

                <div className="grid lg:grid-cols-2 gap-8 p-8">

                    {/* Your Product */}

                    <div className="border rounded-3xl shadow-lg p-6">

                        <h3 className="text-xl font-bold text-center mb-6">

                            Your Product

                        </h3>

                        <img
                            src={searchedImage}
                            className="h-64 mx-auto object-contain"
                            alt=""
                        />

                        <h2 className="text-2xl font-bold mt-6">

                            {searchedProduct.product_name}

                        </h2>

                        <p className="text-gray-500">

                            {searchedProduct.brand}

                        </p>

                        <div className="mt-6 space-y-4">

                            <div className="flex justify-between">

                                <span>Price</span>

                                <span className="font-bold">

                                    ₹{searchedProduct.price}

                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span>Rating</span>

                                <span>

                                    ⭐ {searchedProduct.rating}

                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span>Sustainability</span>

                                <span>

                                    🌱 {searchedProduct.sustainability_score}

                                </span>

                            </div>

                        </div>

                    </div>

                    {/* Recommended Product */}

                    <div className="border-2 border-green-600 rounded-3xl shadow-xl p-6">

                        <div className="flex justify-between">

                            <h3 className="text-xl font-bold">

                                AI Recommendation

                            </h3>

                            <span className="bg-green-600 text-white px-3 py-1 rounded-full">

                                BEST

                            </span>

                        </div>

                        <img
                            src={recommendedImage}
                            className="h-64 mx-auto object-contain mt-6"
                            alt=""
                        />

                        <h2 className="text-2xl font-bold mt-6">

                            {recommendedProduct.product_name}

                        </h2>

                        <p className="text-gray-500">

                            {recommendedProduct.brand}

                        </p>

                        <div className="mt-6 space-y-4">

                            <div className="flex justify-between">

                                <span>Price</span>

                                <span className={cheaper ? "font-bold text-green-600" : "font-bold"}>

                                    ₹{recommendedProduct.price}

                                    {cheaper && " ✅"}

                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span>Rating</span>

                                <span className={betterRating ? "text-green-600 font-bold" : ""}>

                                    ⭐ {recommendedProduct.rating}

                                    {betterRating && " ✅"}

                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span>Sustainability</span>

                                <span className={betterEco ? "text-green-600 font-bold" : ""}>

                                    🌱 {recommendedProduct.sustainability_score}

                                    {betterEco && " ✅"}

                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span>AI Score</span>

                                <span className="text-green-700 font-bold">

                                    {(recommendedProduct.final_score * 100).toFixed(0)}%

                                </span>

                            </div>

                        </div>

                    </div>

                </div>

                {/* AI Summary */}

                <div className="mx-8 mb-8 bg-green-50 rounded-3xl p-8">

                    <h3 className="text-2xl font-bold mb-5">

                        🧠 AI Recommendation Summary

                    </h3>

                    <ul className="space-y-4 text-lg">

                        {cheaper && (
                            <li>✅ This recommendation is more affordable.</li>
                        )}

                        {betterRating && (
                            <li>✅ It has a higher customer rating.</li>
                        )}

                        {betterEco && (
                            <li>✅ It has a better sustainability score.</li>
                        )}

                        <li>
                            ✅ {(recommendedProduct.similarity_score * 100).toFixed(1)}% semantic similarity with your searched product.
                        </li>

                        <li>
                            ✅ Selected using the Hybrid AI Recommendation Engine.
                        </li>

                    </ul>

                </div>

            </div>

        </div>

    );

}