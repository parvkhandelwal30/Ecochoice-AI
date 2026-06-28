export default function RecommendationCard({
    item,
    index,
    onView,
    onCompare,
}) {

    if (!item) return null;

    const {
        product_name = "Unknown Product",
        brand = "Unknown Brand",
        category = "General",
        price = "N/A",
        rating = 0,
        sustainability_score = 0,
        similarity_score = 0,
        final_score = 0,
        confidence = "Low",
        mode = "Balanced",
        image = "",
    } = item;

    /* ----------------------- */
    /* Category Images         */
    /* ----------------------- */

    const categoryImages = {

        jewellery: "/images/jewellery.jpg",

        electronics: "/images/electronics.jpg",

        clothing: "/images/clothing.jpg",

        cosmetics: "/images/cosmetics.jpg",

        "home decor": "/images/homedecor.jpg",

        "home furnishing": "/images/homedecor.jpg",

        fashion: "/images/clothing.jpg",

        "fashion jewellery": "/images/jewellery.jpg",

        accessories: "/images/jewellery.jpg",

    };

    const placeholderImage =
        categoryImages[category?.toLowerCase()] ||
        "/images/shopping.jpg";

    /* ----------------------- */
    /* Ranking                 */
    /* ----------------------- */

    const rankings = [

        {
            title: "🥇 Best Match",
            color: "bg-green-600",
        },

        {
            title: "🥈 Runner Up",
            color: "bg-blue-600",
        },

        {
            title: "🥉 Third Best",
            color: "bg-orange-500",
        },

        {
            title: "⭐ Top Pick #4",
            color: "bg-purple-600",
        },

        {
            title: "⭐ Top Pick #5",
            color: "bg-gray-700",
        },

    ];

    const badge =
        rankings[index] || {
            title: `#${index + 1}`,
            color: "bg-gray-700",
        };

    const confidenceColor =
        confidence === "High"
            ? "bg-green-600"
            : confidence === "Medium"
            ? "bg-yellow-500"
            : "bg-red-500";

    const ecoColor =
        sustainability_score >= 70
            ? "bg-green-600"
            : sustainability_score >= 40
            ? "bg-yellow-500"
            : "bg-red-500";

    return (

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            {/* Ranking */}

            <div className={`${badge.color} text-white text-center py-3 font-bold text-lg`}>

                {badge.title}

            </div>

            {/* Product Image */}

            <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden flex justify-center items-center">

                <img
                    src={image || placeholderImage}
                    alt={product_name}
                    className="w-full h-full object-contain p-6 transition duration-300 hover:scale-105"
                    onError={(e) => {
                        e.target.src = placeholderImage;
                    }}
                />

            </div>

            {/* Card Content */}

            <div className="p-6">

                <div className="flex justify-between items-start gap-3">

                    <h2 className="text-xl font-bold leading-tight text-gray-900">

                        {product_name}

                    </h2>

                    <span
                        className={`px-3 py-1 rounded-full text-white text-sm ${confidenceColor}`}
                    >
                        {confidence}
                    </span>

                </div>

                <p className="text-gray-500 mt-2">

                    {brand}

                </p>

                <div className="flex justify-between items-center mt-6">

                    <h3 className="text-4xl font-bold text-green-700">

                        ₹{price}

                    </h3>

                    <div className="text-yellow-500 font-semibold">

                        ⭐ {rating || "N/A"}

                    </div>

                </div>

                {/* Eco Score */}

                <div className="mt-8">

                    <div className="flex justify-between mb-2">

                        <span className="font-semibold">
                            🌱 Eco Score
                        </span>

                        <span>
                            {sustainability_score}/100
                        </span>

                    </div>

                    <div className="w-full h-3 bg-gray-200 rounded-full">

                        <div
                            className={`${ecoColor} h-3 rounded-full transition-all duration-700`}
                            style={{
                                width: `${sustainability_score}%`,
                            }}
                        />

                    </div>

                </div>

                {/* Similarity */}

                <div className="mt-6">

                    <div className="flex justify-between mb-2">

                        <span className="font-semibold">
                            🤖 Similarity
                        </span>

                        <span>
                            {(similarity_score * 100).toFixed(1)}%
                        </span>

                    </div>

                    <div className="w-full h-3 bg-gray-200 rounded-full">

                        <div
                            className="bg-blue-600 h-3 rounded-full transition-all duration-700"
                            style={{
                                width: `${similarity_score * 100}%`,
                            }}
                        />

                    </div>

                </div>

                {/* Details */}

                <div className="grid grid-cols-2 gap-5 mt-8">

                    <div>

                        <p className="text-gray-500 text-sm">
                            Category
                        </p>

                        <p className="font-semibold">
                            {category}
                        </p>

                    </div>

                    <div>

                        <p className="text-gray-500 text-sm">
                            Recommendation Mode
                        </p>

                        <p className="font-semibold capitalize">
                            {mode}
                        </p>

                    </div>

                </div>

                {/* AI Recommendation Score */}

                <div className="mt-8 bg-gradient-to-r from-green-100 to-green-50 rounded-2xl p-5">

                    <div className="flex justify-between items-center">

                        <span className="font-semibold">
                            🧠 AI Recommendation Score
                        </span>

                        <span className="text-3xl font-bold text-green-700">

                            {(final_score * 100).toFixed(0)}%

                        </span>

                    </div>

                </div>

                {/* Why Recommended */}

                <div className="mt-8">

                    <h3 className="font-bold text-lg mb-3">

                        Why Recommended?

                    </h3>

                    <ul className="space-y-2 text-gray-700 text-sm">

                        <li>✅ Same product category</li>

                        <li>
                            ✅ {(similarity_score * 100).toFixed(1)}% semantic similarity
                        </li>

                        <li>
                            ✅ Sustainability score considered
                        </li>

                        <li>
                            ✅ Ranked using Hybrid AI Recommendation Engine
                        </li>

                    </ul>

                </div>

                {/* Action Buttons */}

                <div className="grid grid-cols-2 gap-4 mt-8">

                    <button
                        onClick={onView}
                        className="bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-xl transition-all duration-300"
                    >
                        View Details
                    </button>

                    <button
                        onClick={onCompare}
                        className="border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white font-semibold py-3 rounded-xl transition-all duration-300"
                    >
                        Compare
                    </button>

                </div>

            </div>

        </div>

    );

}