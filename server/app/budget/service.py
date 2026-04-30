"""Budget item service — CRUD and overspending alerts."""

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.budget.models import BudgetItem
from app.budget.schemas import BudgetItemCreate, BudgetItemUpdate


async def create_item(
    db: AsyncSession, project_id: int, data: BudgetItemCreate,
) -> BudgetItem:
    item = BudgetItem(project_id=project_id, **data.model_dump())
    db.add(item)
    await db.commit()
    await db.refresh(item)
    return item


async def list_items(db: AsyncSession, project_id: int) -> list[BudgetItem]:
    result = await db.execute(
        select(BudgetItem)
        .where(BudgetItem.project_id == project_id)
        .order_by(BudgetItem.id)
    )
    return list(result.scalars().all())


async def update_item(
    db: AsyncSession, item_id: int, data: BudgetItemUpdate,
) -> BudgetItem | None:
    item = await db.get(BudgetItem, item_id)
    if not item:
        return None
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(item, key, value)
    await db.commit()
    await db.refresh(item)
    return item


async def get_summary(db: AsyncSession, project_id: int) -> dict:
    items = await list_items(db, project_id)
    if not items:
        return {
            "total_planned": 0, "total_actual": 0, "remaining": 0,
            "over_budget": False, "items": [], "alerts": [],
        }

    total_planned = sum(i.planned_amount for i in items)
    total_actual = sum(i.actual_amount for i in items)
    remaining = total_planned - total_actual

    alerts = []
    if total_actual > total_planned:
        alerts.append({
            "type": "over_budget",
            "message": f"总支出已超预算 ¥{total_actual - total_planned:,.0f}",
        })
    for item in items:
        if item.actual_amount > item.planned_amount > 0:
            pct = int((item.actual_amount - item.planned_amount) / item.planned_amount * 100)
            alerts.append({
                "type": "category_over",
                "category": item.category,
                "message": f"【{item.category}】超预算 {pct}%",
            })

    return {
        "total_planned": total_planned,
        "total_actual": total_actual,
        "remaining": remaining,
        "over_budget": total_actual > total_planned,
        "items": items,
        "alerts": alerts,
    }
