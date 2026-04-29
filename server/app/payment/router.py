"""Payment router — subscription and one-time payments."""

from fastapi import APIRouter

router = APIRouter()


@router.post("/subscribe")
async def create_subscription():
    """Create Pro subscription."""
    return {"message": "TODO: implement subscription"}


@router.post("/verify-receipt")
async def verify_receipt():
    """Verify iOS IAP receipt."""
    return {"message": "TODO: implement receipt verification"}
