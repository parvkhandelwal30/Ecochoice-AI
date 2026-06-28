from fastapi import FastAPI

from loader import load_model

from routes import products
from routes import recommendations
from routes import health

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(

    title="EcoChoice AI",

    description="Sustainability Aware Recommendation Engine",

    version="2.0.0"

)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://ecochoice-ai.vercel.app/",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


artifacts = load_model()

products.initialize(

    artifacts["products"]

)

recommendations.initialize(

    artifacts["products"],

    artifacts["similarity_matrix"],

    artifacts["product_indices"]

)


app.include_router(

    health.router

)

app.include_router(

    products.router

)

app.include_router(

    recommendations.router

)


@app.get(
    "/",
    tags=["Home"]
)
def home():

    return {

        "success": True,

        "message": "Welcome to EcoChoice AI",

        "docs": "/docs"

    }