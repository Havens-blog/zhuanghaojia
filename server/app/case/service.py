"""Case service — read-only queries for renovation cases."""

from sqlalchemy import select, func
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from app.case.models import Case, CaseCost


async def list_cases(
    db: AsyncSession,
    style: str = "",
    city: str = "",
    limit: int = 10,
    offset: int = 0,
) -> tuple[list[Case], int]:
    query = select(Case)
    count_query = select(func.count()).select_from(Case)

    if style:
        query = query.where(Case.style.ilike(f"%{style}%"))
        count_query = count_query.where(Case.style.ilike(f"%{style}%"))
    if city:
        query = query.where(Case.city.ilike(f"%{city}%"))
        count_query = count_query.where(Case.city.ilike(f"%{city}%"))

    total = (await db.execute(count_query)).scalar_one()
    result = await db.execute(
        query.order_by(Case.review_count.desc()).limit(limit).offset(offset)
    )
    return list(result.scalars().all()), total


async def get_case(db: AsyncSession, case_id: int) -> Case | None:
    result = await db.execute(
        select(Case).options(selectinload(Case.costs)).where(Case.id == case_id)
    )
    return result.scalar_one_or_none()


async def get_similar_cases(
    db: AsyncSession, case_id: int, limit: int = 5,
) -> list[Case]:
    case = await get_case(db, case_id)
    if not case:
        return []
    result = await db.execute(
        select(Case)
        .where(
            Case.id != case_id,
            Case.style == case.style,
            Case.area.between(case.area - 15, case.area + 15),
        )
        .order_by(Case.rating.desc())
        .limit(limit)
    )
    return list(result.scalars().all())
