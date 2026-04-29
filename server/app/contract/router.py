"""Contract router — contract upload and review."""

from fastapi import APIRouter

router = APIRouter()


@router.post("/upload")
async def upload_contract():
    """Upload a contract for AI review."""
    return {"message": "TODO: implement contract upload"}


@router.get("/reviews/{review_id}")
async def get_contract_review(review_id: int):
    """Get contract review results."""
    return {"message": "TODO: implement contract review query", "review_id": review_id}
