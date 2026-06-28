from schemas import Product, RecommendationResponse
from config import RECOMMENDATION_MODES

from utils.helpers import (
    category_similarity,
    brand_similarity,
    material_similarity,
    price_similarity,
    normalize_rating
)

from utils.confidence import confidence_label


def recommend_hybrid(
    products,
    similarity_matrix,
    product_indices,
    product_name,
    n=5,
    mode="balanced"
):
    """
    Hybrid Recommendation Engine

    Score Components:
        35% Semantic Similarity
        20% Category Similarity
        10% Brand Similarity
        10% Price Similarity
        10% Material Similarity
        10% Sustainability
         5% Rating
    """

    # ----------------------------------------------------
    # Product Exists?
    # ----------------------------------------------------

    if product_name not in product_indices:

        return RecommendationResponse(
            success=False,
            count=0,
            recommendations=[]
        )

    idx = product_indices[product_name]

    # Handle duplicate product names
    if hasattr(idx, "iloc"):
        idx = int(idx.iloc[0])
    else:
        idx = int(idx)

    selected_product = products.iloc[idx]

    similarity_scores = list(
        enumerate(similarity_matrix[idx])
    )

    recommendations = []
    # Load recommendation weights

    weights = RECOMMENDATION_MODES.get(
    mode.lower(),
    RECOMMENDATION_MODES["balanced"]
)

    # ----------------------------------------------------
    # Evaluate Every Product
    # ----------------------------------------------------

    for i, semantic_similarity in similarity_scores:

        if i == idx:
            continue

        candidate = products.iloc[i]

        # -----------------------------
        # Feature Scores
        # -----------------------------

        category_score = category_similarity(
            selected_product["main_category"],
            candidate["main_category"]
        )

        brand_score = brand_similarity(
            selected_product["brand"],
            candidate["brand"]
        )

        material_score = material_similarity(
            selected_product["detected_materials"],
            candidate["detected_materials"]
        )

        price_score = price_similarity(
            selected_product["discounted_price"],
            candidate["discounted_price"]
        )

        sustainability_score = (
            candidate["sustainability_score"] / 100
        )

        rating_score = normalize_rating(
            candidate["product_rating"]
        )

        # -----------------------------
        # Final Score
        # -----------------------------

        final_score = (

    weights["semantic"] * semantic_similarity +

    weights["category"] * category_score +

    weights["brand"] * brand_score +

    weights["price"] * price_score +

    weights["material"] * material_score +

    weights["sustainability"] * sustainability_score +

    weights["rating"] * rating_score

)

        # -----------------------------
        # Explainability
        # -----------------------------

        reasons = []

        if category_score == 1:
            reasons.append("Same category")

        if brand_score == 1:
            reasons.append("Same brand")

        if material_score >= 0.50:
            reasons.append("Similar materials")

        if price_score >= 0.80:
            reasons.append("Similar price")

        if sustainability_score >= 0.70:
            reasons.append("Highly sustainable")

        if semantic_similarity >= 0.70:
            reasons.append("Highly similar description")

        explanation = ", ".join(reasons)

        # -----------------------------
        # Store Recommendation
        # -----------------------------

        recommendations.append(

            {

                "product_name":
                    candidate["product_name"],

                "brand":
                    candidate["brand"],

                "category":
                    candidate["main_category"],

                "price":
                    (
                        None
                        if candidate["discounted_price"] != candidate["discounted_price"]
                        else float(candidate["discounted_price"])
                    ),

                "rating":
                    float(candidate["product_rating"]),

                "sustainability_score":
                    round(candidate["sustainability_score"], 2),

                "similarity_score":
                    round(semantic_similarity, 3),

                "category_similarity":
                    round(category_score, 3),

                "brand_similarity":
                    round(brand_score, 3),

                "material_similarity":
                    round(material_score, 3),

                "price_similarity":
                    round(price_score, 3),

                "rating_score":
                    round(rating_score, 3),

                "final_score":
                    round(final_score, 3),

                "confidence":
                    confidence_label(final_score),

                "reason":
                    explanation,

                "image":
                    candidate.get("image", ""),
                "mode": mode
                

            }

        )

    # ----------------------------------------------------
    # Sort Recommendations
    # ----------------------------------------------------

    recommendations.sort(

        key=lambda x: x["final_score"],

        reverse=True

    )

    recommendations = recommendations[:n]

    # ----------------------------------------------------
    # Convert to Product Objects
    # ----------------------------------------------------

    product_objects = []

    for item in recommendations:

        product_objects.append(

            Product(

                product_name=item["product_name"],

                brand=item["brand"],

                category=item["category"],

                price=item["price"],

                rating=item["rating"],

                sustainability_score=item["sustainability_score"],

                similarity_score=item["similarity_score"],

                final_score=item["final_score"],

                confidence=item["confidence"],

                image=item["image"],
                
                mode = mode

            )

        )

    # ----------------------------------------------------
    # Return Response
    # ----------------------------------------------------

    return RecommendationResponse(

    success=True,

    mode=mode,

    count=len(product_objects),

    recommendations=product_objects

)