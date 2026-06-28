from pydantic import BaseModel
from typing import List, Optional


class Product(BaseModel):

    product_name: str
    brand: Optional[str]
    category: str

    price: Optional[float]

    rating: float

    sustainability_score: float

    similarity_score: float

    final_score: float

    confidence: str

    image: Optional[str]
    
    mode: str


class RecommendationResponse(BaseModel):

    success: bool

    mode: str

    count: int

    recommendations: List[Product]