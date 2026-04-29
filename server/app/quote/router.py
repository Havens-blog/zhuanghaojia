"""Quote router — quote upload and review."""

from fastapi import APIRouter

router = APIRouter()


@router.post("/upload")
async def upload_quote():
    """Upload a quote for AI review."""
    return {"message": "TODO: implement quote upload"}


@router.get("/reviews/{review_id}")
async def get_review(review_id: int):
    """Get quote review results."""
    return {"message": "TODO: implement review query", "review_id": review_id}


@router.get("/compare")
async def compare_quotes():
    """Compare multiple quotes."""
    return {"message": "TODO: implement quote comparison"}
