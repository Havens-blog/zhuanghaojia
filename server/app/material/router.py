"""Material router — public search and price comparison."""

from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.material import service as material_service
from app.material.schemas import MaterialRead, MaterialSearchResponse

router = APIRouter()


@router.get("/search", response_model=MaterialSearchResponse)
async def search_materials(
    q: str = "", category: str = "", limit: int = 10, offset: int = 0,
    db: AsyncSession = Depends(get_db),
):
    items, total = await material_service.search_materials(db, q, category, limit, offset)
    return MaterialSearchResponse(items=items, total=total)


@router.get("/categories", response_model=list[str])
async def list_categories(db: AsyncSession = Depends(get_db)):
    return await material_service.list_categories(db)


@router.get("/{material_id}", response_model=MaterialRead)
async def get_material(material_id: int, db: AsyncSession = Depends(get_db)):
    material = await material_service.get_material(db, material_id)
    if not material:
        raise HTTPException(status_code=404, detail="材料不存在")
    return material
