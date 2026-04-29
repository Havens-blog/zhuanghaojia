"""Case router — public read-only case endpoints."""

from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.case import service as case_service
from app.case.schemas import CaseRead, CaseListResponse, CaseListItem

router = APIRouter()


@router.get("/", response_model=CaseListResponse)
async def list_cases(
    style: str = "", city: str = "", limit: int = 10, offset: int = 0,
    db: AsyncSession = Depends(get_db),
):
    items, total = await case_service.list_cases(db, style, city, limit, offset)
    return CaseListResponse(items=items, total=total)


@router.get("/{case_id}", response_model=CaseRead)
async def get_case(case_id: int, db: AsyncSession = Depends(get_db)):
    case = await case_service.get_case(db, case_id)
    if not case:
        raise HTTPException(status_code=404, detail="案例不存在")
    return case


@router.get("/{case_id}/similar", response_model=list[CaseListItem])
async def get_similar_cases(
    case_id: int, limit: int = 5, db: AsyncSession = Depends(get_db),
):
    return await case_service.get_similar_cases(db, case_id, limit)
