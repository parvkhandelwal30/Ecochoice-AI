from fastapi import APIRouter

from recommender import recommend_hybrid

from schemas import RecommendationResponse

router = APIRouter()

products = None
similarity_matrix = None
product_indices = None


def initialize(

    prod,

    similarity,

    indices

):

    global products
    global similarity_matrix
    global product_indices

    products = prod
    similarity_matrix = similarity
    product_indices = indices


@router.get(
    "/recommend",
    response_model=RecommendationResponse,
    tags=["Recommendations"]
)
def recommend(
    product_name: str,
    n: int = 5,
    mode: str = "balanced"
):

    return recommend_hybrid(
        products,
        similarity_matrix,
        product_indices,
        product_name,
        n,
        mode
    )