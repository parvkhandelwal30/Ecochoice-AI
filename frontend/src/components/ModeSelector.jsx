export default function ModeSelector({ mode, setMode }) {

    const modes = [
        {
            value: "balanced",
            label: "⚖️ Balanced",
        },
        {
            value: "eco",
            label: "🌱 Eco First",
        },
        {
            value: "similarity",
            label: "🎯 Similar Products",
        },
        {
            value: "budget",
            label: "💰 Budget Friendly",
        },
        {
            value: "premium",
            label: "💎 Premium Products",
        },
    ];

    return (

        <div className="mt-8">

            <label className="block mb-3 text-lg font-semibold text-gray-700">

                Recommendation Strategy

            </label>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                {modes.map((item) => (

                    <button

                        key={item.value}

                        onClick={() => setMode(item.value)}

                        className={`rounded-xl border-2 p-4 transition-all duration-300 font-semibold

                            ${
                                mode === item.value
                                    ? "bg-green-700 text-white border-green-700 shadow-lg"
                                    : "bg-white hover:border-green-600"
                            }`}

                    >

                        {item.label}

                    </button>

                ))}

            </div>

        </div>

    );

}