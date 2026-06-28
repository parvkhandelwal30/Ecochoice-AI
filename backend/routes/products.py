from fastapi import APIRouter

router = APIRouter()

products = None


def initialize(data):

    global products

    products = data


@router.get(
    "/products",
    tags=["Products"]
)
def get_products(limit: int = 20):

    return {

        "success": True,

        "count": min(limit, len(products)),

        "products":

        products["product_name"].head(limit).tolist()

    }


@router.get(
    "/product",
    tags=["Products"]
)
def get_product(product_name: str):

    product = products[
        products["product_name"] == product_name
    ]

    if product.empty:

        return {

            "success": False,

            "message": "Product not found."

        }

    product = product.iloc[0]

    return {

        "success": True,

        "product": {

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

            "image": (
                "/images/electronics.jpg"
                if str(product.get("main_category", "")).lower() == "electronics"
                else "/images/clothing.jpg"
                if str(product.get("main_category", "")).lower() == "clothing"
                else "/images/cosmetics.jpg"
                if str(product.get("main_category", "")).lower() == "cosmetics"
                else "/images/jewellery.jpg"
                if "jewellery" in str(product.get("main_category", "")).lower()
                else "/images/homedecor.jpg"
                if "home" in str(product.get("main_category", "")).lower()
                else "/images/shopping.jpg"
            )

        }
}
@router.get(
    "/search-products",
    tags=["Products"]
)
def search_products(
    query: str,
    limit: int = 8
):

    if products is None:
        return {
            "success": False,
            "products": []
        }

    query = query.strip()

    if not query:
        return {
            "success": True,
            "products": []
        }

    matches = (
        products[
            products["product_name"]
            .str.contains(query, case=False, na=False)
        ]["product_name"]
        .drop_duplicates()
        .head(limit)
        .tolist()
    )

    return {
        "success": True,
        "count": len(matches),
        "products": matches
    }