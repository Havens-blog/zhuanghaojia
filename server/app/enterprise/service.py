"""Enterprise service — search and detail queries."""

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.enterprise.models import Enterprise


async def search_enterprises(
    db: AsyncSession,
    q: str = "",
    limit: int = 10,
    offset: int = 0,
) -> tuple[list[Enterprise], int]:
    query = select(Enterprise)
    count_query = select(func.count()).select_from(Enterprise)

    if q:
        pattern = f"%{q}%"
        filter_clause = (
            Enterprise.name.ilike(pattern)
            | Enterprise.business_type.ilike(pattern)
            | Enterprise.location.ilike(pattern)
        )
        query = query.where(filter_clause)
        count_query = count_query.where(filter_clause)

    total = (await db.execute(count_query)).scalar_one()
    result = await db.execute(
        query.order_by(Enterprise.health_score.desc().nulls_last())
        .limit(limit).offset(offset)
    )
    return list(result.scalars().all()), total


async def get_enterprise(db: AsyncSession, enterprise_id: int) -> Enterprise | None:
    result = await db.execute(select(Enterprise).where(Enterprise.id == enterprise_id))
    return result.scalar_one_or_none()
