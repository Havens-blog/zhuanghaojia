"""Enterprise router — public search and detail."""

from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.enterprise import service as enterprise_service
from app.enterprise.schemas import EnterpriseRead, EnterpriseSearchResponse

router = APIRouter()


@router.get("/search", response_model=EnterpriseSearchResponse)
async def search_enterprises(
    q: str = "", limit: int = 10, offset: int = 0,
    db: AsyncSession = Depends(get_db),
):
    items, total = await enterprise_service.search_enterprises(db, q, limit, offset)
    return EnterpriseSearchResponse(items=items, total=total)


@router.get("/{enterprise_id}", response_model=EnterpriseRead)
async def get_enterprise(enterprise_id: int, db: AsyncSession = Depends(get_db)):
    enterprise = await enterprise_service.get_enterprise(db, enterprise_id)
    if not enterprise:
        raise HTTPException(status_code=404, detail="企业不存在")
    return enterprise
