from fastapi import APIRouter

router = APIRouter()


@router.get(
    "/health",
    tags=["System"]
)
def health():

    return {
        "status": "healthy",
        "api": "EcoChoice AI",
        "version": "2.0.0"
    }