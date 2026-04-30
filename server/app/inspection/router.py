"""Inspection router — AI construction quality inspection."""

from typing import Annotated

from fastapi import APIRouter, HTTPException, Depends

from app.auth.dependencies import CurrentUser, DBSession
from app.inspection import service as inspection_service
from app.inspection.schemas import (
    InspectionCreate, InspectionRead, InspectionListResponse,
)
from app.core.usage import check_inspection_limit
from app.auth.models import User

router = APIRouter()


@router.post("/", response_model=InspectionRead, status_code=201)
async def create_inspection(
    data: InspectionCreate,
    user: Annotated[User, Depends(check_inspection_limit)],
    db: DBSession,
):
    return await inspection_service.create_inspection(db, user.id, data)


@router.get("/{inspection_id}", response_model=InspectionRead)
async def get_inspection(inspection_id: int, user: CurrentUser, db: DBSession):
    inspection = await inspection_service.get_inspection(db, inspection_id, user.id)
    if not inspection:
        raise HTTPException(status_code=404, detail="验收记录不存在")
    return inspection


@router.get("/", response_model=InspectionListResponse)
async def list_inspections(
    user: CurrentUser, db: DBSession,
    project_id: int | None = None, limit: int = 10, offset: int = 0,
):
    items, total = await inspection_service.list_inspections(
        db, user.id, project_id, limit, offset,
    )
    return InspectionListResponse(items=items, total=total)
