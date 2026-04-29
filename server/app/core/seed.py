"""Seed data entry point — idempotent, safe to re-run."""

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.case.models import Case
from app.material.models import Material
from app.enterprise.models import Enterprise

from app.core.seed_cases import make_cases
from app.core.seed_materials import make_materials
from app.core.seed_enterprises import make_enterprises


async def _count(db: AsyncSession, model: type) -> int:
    result = await db.execute(select(func.count()).select_from(model))
    return result.scalar_one()


async def seed_all(db: AsyncSession) -> None:
    """Seed all reference data. Skips if data already present."""

    if await _count(db, Case) == 0:
        cases, costs = make_cases()
        db.add_all(cases)
        db.add_all(costs)
        print(f"  Seeded {len(cases)} cases with {len(costs)} cost items")
    else:
        print("  Cases already exist — skipping")

    if await _count(db, Material) == 0:
        materials, prices = make_materials()
        db.add_all(materials)
        db.add_all(prices)
        print(f"  Seeded {len(materials)} materials with {len(prices)} prices")
    else:
        print("  Materials already exist — skipping")

    if await _count(db, Enterprise) == 0:
        enterprises = make_enterprises()
        db.add_all(enterprises)
        print(f"  Seeded {len(enterprises)} enterprises")
    else:
        print("  Enterprises already exist — skipping")

    await db.commit()
    print("Seed complete.")
