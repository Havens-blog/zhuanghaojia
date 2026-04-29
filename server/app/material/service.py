"""Material service — search and price comparison."""

from sqlalchemy import select, func, distinct
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from app.material.models import Material, MaterialPrice


async def search_materials(
    db: AsyncSession,
    q: str = "",
    category: str = "",
    limit: int = 10,
    offset: int = 0,
) -> tuple[list[Material], int]:
    query = select(Material).where(Material.is_active.is_(True))
    count_query = select(func.count()).select_from(Material).where(Material.is_active.is_(True))

    if q:
        pattern = f"%{q}%"
        filter_clause = (
            Material.name.ilike(pattern)
            | Material.brand.ilike(pattern)
            | Material.model.ilike(pattern)
        )
        query = query.where(filter_clause)
        count_query = count_query.where(filter_clause)
    if category:
        query = query.where(Material.category == category)
        count_query = count_query.where(Material.category == category)

    total = (await db.execute(count_query)).scalar_one()
    result = await db.execute(
        query.options(selectinload(Material.prices))
        .order_by(Material.id)
        .limit(limit).offset(offset)
    )
    return list(result.scalars().all()), total


async def get_material(db: AsyncSession, material_id: int) -> Material | None:
    result = await db.execute(
        select(Material).options(selectinload(Material.prices)).where(Material.id == material_id)
    )
    return result.scalar_one_or_none()


async def list_categories(db: AsyncSession) -> list[str]:
    result = await db.execute(
        select(distinct(Material.category))
        .where(Material.is_active.is_(True))
        .order_by(Material.category)
    )
    return [row[0] for row in result.all()]
