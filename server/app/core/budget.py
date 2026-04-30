"""Budget estimation engine — style→material→price pipeline."""

from __future__ import annotations

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.material.models import MaterialPrice, Material
from app.case.models import Case, CaseCost

# Standard material categories per room renovation
STYLE_MATERIALS: dict[str, dict[str, float]] = {
    "现代简约": {
        "水电改造": 0.12, "瓷砖地板": 0.22, "墙面工程": 0.10,
        "全屋定制": 0.28, "厨卫": 0.15, "其他": 0.13,
    },
    "日式原木": {
        "水电改造": 0.12, "木地板": 0.20, "墙面工程": 0.08,
        "全屋定制": 0.32, "厨卫": 0.15, "其他": 0.13,
    },
    "新中式": {
        "水电改造": 0.10, "瓷砖地板": 0.18, "墙面工程": 0.10,
        "全屋定制": 0.30, "厨卫": 0.17, "其他": 0.15,
    },
    "轻奢": {
        "水电改造": 0.10, "瓷砖地板": 0.25, "墙面工程": 0.12,
        "全屋定制": 0.28, "厨卫": 0.15, "其他": 0.10,
    },
    "北欧": {
        "水电改造": 0.13, "木地板": 0.20, "墙面工程": 0.10,
        "全屋定制": 0.27, "厨卫": 0.15, "其他": 0.15,
    },
    "法式": {
        "水电改造": 0.10, "瓷砖地板": 0.22, "墙面工程": 0.15,
        "全屋定制": 0.25, "厨卫": 0.15, "其他": 0.13,
    },
    "工业风": {
        "水电改造": 0.13, "瓷砖地板": 0.15, "墙面工程": 0.10,
        "全屋定制": 0.25, "厨卫": 0.20, "其他": 0.17,
    },
    "极简": {
        "水电改造": 0.14, "瓷砖地板": 0.22, "墙面工程": 0.12,
        "全屋定制": 0.25, "厨卫": 0.15, "其他": 0.12,
    },
}

# Price per sqm by style (low/high range in CNY)
STYLE_UNIT_PRICE: dict[str, tuple[int, int]] = {
    "现代简约": (800, 1500), "日式原木": (900, 1600), "新中式": (1000, 1800),
    "轻奢": (1200, 2200), "北欧": (800, 1400), "法式": (1100, 2000),
    "工业风": (700, 1300), "极简": (900, 1700),
}


def estimate_budget(style: str, area: float) -> dict:
    """Calculate budget estimate for a given style and area."""
    low_unit, high_unit = STYLE_UNIT_PRICE.get(style, (800, 1500))
    low_total = int(low_unit * area)
    high_total = int(high_unit * area)

    ratios = STYLE_MATERIALS.get(style, STYLE_MATERIALS["现代简约"])
    items = [
        {"name": cat, "amount": int(low_total * ratio + (high_total - low_total) * ratio / 2)}
        for cat, ratio in ratios.items()
    ]
    return {"low": low_total, "high": high_total, "items": items}


async def get_material_prices(
    db: AsyncSession, category: str,
) -> list[dict]:
    """Fetch material prices for a category."""
    result = await db.execute(
        select(Material.name, Material.brand, MaterialPrice.channel, MaterialPrice.price)
        .join(MaterialPrice, Material.id == MaterialPrice.material_id)
        .where(Material.category == category, Material.is_active == True)
        .order_by(MaterialPrice.price)
    )
    return [
        {"name": r[0], "brand": r[1], "channel": r[2], "price": r[3]}
        for r in result.all()
    ]


async def match_cases(
    db: AsyncSession, style: str, area: float, limit: int = 5,
) -> list[dict]:
    """Find similar real cases by style and area range."""
    area_low, area_high = area * 0.7, area * 1.3
    result = await db.execute(
        select(Case)
        .where(Case.style == style, Case.area.between(area_low, area_high))
        .order_by(Case.created_at.desc())
        .limit(limit)
    )
    cases = result.scalars().all()
    return [
        {"id": c.id, "title": c.title, "area": c.area, "total_cost": c.total_cost}
        for c in cases
    ]
