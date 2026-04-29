"""Material router — material search and price comparison."""

from fastapi import APIRouter

router = APIRouter()


@router.get("/search")
async def search_materials(q: str = "", category: str = ""):
    """Search materials with price comparison."""
    return {"message": "TODO: implement material search", "q": q}


@router.get("/{material_id}")
async def get_material(material_id: int):
    """Get material detail with multi-channel prices."""
    return {"message": "TODO: implement material detail", "material_id": material_id}
