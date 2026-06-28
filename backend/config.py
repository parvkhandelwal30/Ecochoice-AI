from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "model.pkl"

RECOMMENDATION_MODES = {

    # -------------------------------------------------
    # Balanced
    # -------------------------------------------------

    "balanced": {
        "semantic": 0.35,
        "category": 0.20,
        "brand": 0.10,
        "price": 0.10,
        "material": 0.10,
        "sustainability": 0.10,
        "rating": 0.05
    },

    # -------------------------------------------------
    # Eco First
    # -------------------------------------------------

    "eco": {
        "semantic": 0.10,
        "category": 0.10,
        "brand": 0.05,
        "price": 0.05,
        "material": 0.10,
        "sustainability": 0.50,
        "rating": 0.10
    },

    # -------------------------------------------------
    # Similar Products
    # -------------------------------------------------

    "similarity": {
        "semantic": 0.60,
        "category": 0.20,
        "brand": 0.10,
        "price": 0.03,
        "material": 0.05,
        "sustainability": 0.00,
        "rating": 0.02
    },

    # -------------------------------------------------
    # Budget Friendly
    # -------------------------------------------------

    "budget": {
        "semantic": 0.15,
        "category": 0.10,
        "brand": 0.05,
        "price": 0.55,
        "material": 0.05,
        "sustainability": 0.05,
        "rating": 0.05
    },
    
    "premium": {
        "semantic": 0.15,
        "category": 0.10,
        "brand": 0.30,
        "price": 0.00,
        "material": 0.15,
        "sustainability": 0.05,
        "rating": 0.25
    }

}