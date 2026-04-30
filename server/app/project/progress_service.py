"""Construction progress service — stage tracking and payment reminders."""

from datetime import datetime, timezone

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.project.progress_models import ConstructionStage
from app.core.construction import STANDARD_STAGES, get_payment_reminder, get_progress_summary


async def init_stages(db: AsyncSession, project_id: int) -> list[ConstructionStage]:
    """Create the 7 standard stages for a project if they don't exist."""
    existing = await db.execute(
        select(ConstructionStage)
        .where(ConstructionStage.project_id == project_id)
    )
    if list(existing.scalars().all()):
        return list((await db.execute(
            select(ConstructionStage)
            .where(ConstructionStage.project_id == project_id)
            .order_by(ConstructionStage.id)
        )).scalars().all())

    stages = []
    for s in STANDARD_STAGES:
        stage = ConstructionStage(
            project_id=project_id,
            stage_key=s["key"],
            stage_name=s["name"],
            payment_ratio=s["payment_ratio"],
            status="pending",
        )
        db.add(stage)
        stages.append(stage)
    await db.commit()
    for s in stages:
        await db.refresh(s)
    return stages


async def get_stages(db: AsyncSession, project_id: int) -> list[ConstructionStage]:
    result = await db.execute(
        select(ConstructionStage)
        .where(ConstructionStage.project_id == project_id)
        .order_by(ConstructionStage.id)
    )
    return list(result.scalars().all())


async def update_stage(
    db: AsyncSession, project_id: int, stage_key: str, status: str, notes: str | None = None,
) -> ConstructionStage | None:
    result = await db.execute(
        select(ConstructionStage).where(
            ConstructionStage.project_id == project_id,
            ConstructionStage.stage_key == stage_key,
        )
    )
    stage = result.scalar_one_or_none()
    if not stage:
        return None

    stage.status = status
    if notes:
        stage.notes = notes
    now = datetime.now(timezone.utc)
    if status == "in_progress" and not stage.started_at:
        stage.started_at = now
    if status == "completed":
        stage.completed_at = now
    await db.commit()
    await db.refresh(stage)
    return stage


async def get_progress(db: AsyncSession, project_id: int, budget_total: float | None = None) -> dict:
    stages = await get_stages(db, project_id)
    if not stages:
        return {"total_stages": 7, "completed": 0, "in_progress": 0,
                "progress_pct": 0, "current_stage": None, "stages": [],
                "payment_reminder": None}

    statuses = {s.stage_key: s.status for s in stages}
    summary = get_progress_summary(statuses)

    stage_list = []
    for s in stages:
        stage_list.append({
            "id": s.id,
            "stage_key": s.stage_key,
            "stage_name": s.stage_name,
            "status": s.status,
            "payment_ratio": s.payment_ratio,
            "notes": s.notes,
            "started_at": s.started_at.isoformat() if s.started_at else None,
            "completed_at": s.completed_at.isoformat() if s.completed_at else None,
        })
    summary["stages"] = stage_list

    completed_keys = [s.stage_key for s in stages if s.status == "completed"]
    summary["payment_reminder"] = get_payment_reminder(completed_keys, budget_total)
    return summary
