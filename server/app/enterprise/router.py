"""Enterprise router — renovation company health check."""

from fastapi import APIRouter

router = APIRouter()


@router.get("/search")
async def search_enterprises(q: str = ""):
    """Search renovation companies."""
    return {"message": "TODO: implement enterprise search", "q": q}


@router.get("/{enterprise_id}")
async def get_enterprise(enterprise_id: int):
    """Get enterprise health data."""
    return {"message": "TODO: implement enterprise detail", "enterprise_id": enterprise_id}
