"""Inspection service — AI construction quality inspection."""

import json

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.inspection.models import Inspection
from app.core.mock_ai import get_mock_inspection_result


async def create_inspection(
    db: AsyncSession, user_id: int, data: "InspectionCreate",
) -> Inspection:
    result = get_mock_inspection_result(data.stage_key)
    inspection = Inspection(
        user_id=user_id,
        project_id=data.project_id,
        stage_key=data.stage_key,
        photo_urls=json.dumps(data.photo_uris),
        checks=json.dumps(result["checks"], ensure_ascii=False),
        status="done",
    )
    db.add(inspection)
    await db.commit()
    await db.refresh(inspection)
    return inspection


async def get_inspection(
    db: AsyncSession, inspection_id: int, user_id: int,
) -> Inspection | None:
    result = await db.execute(
        select(Inspection).where(
            Inspection.id == inspection_id, Inspection.user_id == user_id,
        )
    )
    return result.scalar_one_or_none()


async def list_inspections(
    db: AsyncSession, user_id: int, project_id: int | None = None,
    limit: int = 10, offset: int = 0,
) -> tuple[list[Inspection], int]:
    query = select(Inspection).where(Inspection.user_id == user_id)
    count_query = select(func.count()).select_from(Inspection).where(
        Inspection.user_id == user_id,
    )
    if project_id:
        query = query.where(Inspection.project_id == project_id)
        count_query = count_query.where(Inspection.project_id == project_id)

    total = (await db.execute(count_query)).scalar_one()
    result = await db.execute(
        query.order_by(Inspection.created_at.desc()).limit(limit).offset(offset)
    )
    return list(result.scalars().all()), total
