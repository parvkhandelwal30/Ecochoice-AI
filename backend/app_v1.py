from fastapi import FastAPI
import pickle

# -----------------------------
# FastAPI Application
# -----------------------------

app = FastAPI(
    title="EcoChoice AI",
    description="Sustainability Aware Recommendation Engine",
    version="1.0"
)

# -----------------------------
# Load Saved Model
# -----------------------------

with open(
    r"D:\Desktop\programming\Recommendation System\Ecochoice-AI\backend\model.pkl",
    "rb"
) as f:
    artifacts = pickle.load(f)

products = artifacts["products"]
similarity_matrix = artifacts["similarity_matrix"]
product_indices = artifacts["product_indices"]


# -----------------------------
# Confidence Level
# -----------------------------

def confidence_label(score):

    if score >= 0.75:
        return "High"

    elif score >= 0.50:
        return "Medium"

    else:
        return "Low"


# -----------------------------
# Hybrid Recommendation Engine
# -----------------------------

def recommend_hybrid(product_name, n=5):

    if product_name not in product_indices:
        return {
            "error": "Product not found."
        }

    idx = product_indices[product_name]

    sim_scores = list(
        enumerate(similarity_matrix[idx])
    )

    recommendations = []

    for i, similarity in sim_scores:

        sustainability = (
            products.iloc[i]["sustainability_score"]
            / 100
        )

        rating = (
            products.iloc[i]["product_rating"]
            / 5
        )

        final_score = (
            0.6 * similarity
            + 0.3 * sustainability
            + 0.1 * rating
        )

        recommendations.append(
            (
                i,
                similarity,
                final_score
            )
        )

    recommendations = sorted(
        recommendations,
        key=lambda x: x[2],
        reverse=True
    )

    recommendations = recommendations[1:n+1]

    output = []

    for i, sim, score in recommendations:

        product = products.iloc[i]

        output.append({

            "product_name": product["product_name"],

            "brand": product["brand"],

            "category": product["main_category"],

            "price": (
                None
                if product["discounted_price"] != product["discounted_price"]
                else float(product["discounted_price"])
            ),

            "rating": float(product["product_rating"]),

            "sustainability_score":
                round(product["sustainability_score"],2),

            "similarity_score":
                round(sim,3),

            "final_score":
                round(score,3),

            "confidence":
                confidence_label(score),

            "image":
                product["image"]

        })

    return output


# -----------------------------
# Home Endpoint
# -----------------------------

@app.get("/")
def home():

    return {
        "message": "Welcome to EcoChoice AI API",
        "status": "Running"
    }


# -----------------------------
# Product List
# -----------------------------

@app.get("/products")
def get_products(limit: int = 20):

    return (
        products[
            "product_name"
        ]
        .head(limit)
        .tolist()
    )


# -----------------------------
# Product Details
# -----------------------------

@app.get("/product")
def get_product(product_name: str):

    product = products[
        products["product_name"] == product_name
    ]

    if product.empty:

        return {
            "error": "Product not found."
        }

    product = product.iloc[0]

    return {

        "product_name":
            product["product_name"],

        "brand":
            product["brand"],

        "category":
            product["main_category"],

        "description":
            product["description"],

        "price":
            (
                None
                if product["discounted_price"] != product["discounted_price"]
                else float(product["discounted_price"])
            ),

        "rating":
            float(product["product_rating"]),

        "sustainability_score":
            round(product["sustainability_score"],2),

        "image":
            product["image"]

    }


# -----------------------------
# Recommendation Endpoint
# -----------------------------

@app.get("/recommend")
def recommend(product_name: str, n: int = 5):

    return recommend_hybrid(
        product_name,
        n
    )