export default function ProductModal({ item, onClose }) {

    if (!item) return null;

    const placeholder = "/images/default.jpg";

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white rounded-3xl w-[900px] max-h-[90vh] overflow-y-auto shadow-2xl">

                {/* Header */}

                <div className="flex justify-between items-center p-6 border-b">

                    <h2 className="text-3xl font-bold">

                        {item.product_name}

                    </h2>

                    <button

                        onClick={onClose}

                        className="text-3xl hover:text-red-500"

                    >
                        ×
                    </button>

                </div>

                {/* Body */}

                <div className="grid grid-cols-2 gap-8 p-8">

                    {/* Left */}

                    <img

                        src={item.image || placeholder}

                        alt={item.product_name}

                        className="rounded-2xl w-full"

                    />

                    {/* Right */}

                    <div>

                        <h3 className="text-2xl font-bold text-green-700">

                            ₹{item.price}

                        </h3>

                        <p className="mt-3">

                            <strong>Brand:</strong> {item.brand}

                        </p>

                        <p>

                            <strong>Category:</strong> {item.category}

                        </p>

                        <p>

                            <strong>Rating:</strong> ⭐ {item.rating}

                        </p>

                        <p>

                            <strong>Confidence:</strong> {item.confidence}

                        </p>

                        <hr className="my-6" />

                        <h4 className="font-bold text-xl">

                            Why was this recommended?

                        </h4>

                        <ul className="mt-4 space-y-3">

                            <li>✅ Same category as searched product</li>

                            <li>✅ {(item.similarity_score*100).toFixed(1)}% semantic similarity</li>

                            <li>✅ Sustainability score considered</li>

                            <li>✅ Ranked by Hybrid Recommendation Engine</li>

                        </ul>

                        <hr className="my-6" />

                        <div className="bg-green-100 rounded-xl p-4">

                            <h4 className="font-bold">

                                AI Recommendation Score

                            </h4>

                            <p className="text-4xl font-bold text-green-700 mt-2">

                                {(item.final_score*100).toFixed(0)}%

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}