"""Render service — AI render task management."""

import json

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.render.models import RenderTask
from app.render.schemas import RenderTaskCreate
from app.core.mock_ai import get_mock_render_result
from app.core.budget import estimate_budget


async def create_task(
    db: AsyncSession, user_id: int, data: RenderTaskCreate,
) -> RenderTask:
    task = RenderTask(
        user_id=user_id,
        room_id=data.room_id,
        project_id=data.project_id,
        room_type=data.room_type,
        style=data.style,
        input_photo_urls=json.dumps(data.photo_uris),
        render_count=data.render_count,
        status="pending",
        progress=0,
    )
    db.add(task)
    await db.commit()
    await db.refresh(task)
    return task


async def process_task(db: AsyncSession, task_id: int) -> RenderTask:
    """Process render task — generates mock images + real budget estimate."""
    task = await db.get(RenderTask, task_id)
    if not task:
        return None

    task.status = "processing"
    task.progress = 50
    await db.commit()

    mock = get_mock_render_result(task.room_type, task.style)
    budget = estimate_budget(task.style, area=20)

    task.status = "done"
    task.progress = 100
    task.result_image_urls = json.dumps(mock["plans"], ensure_ascii=False)
    task.budget_estimate = json.dumps(budget, ensure_ascii=False)

    await db.commit()
    await db.refresh(task)
    return task


async def get_task(
    db: AsyncSession, task_id: int, user_id: int,
) -> RenderTask | None:
    result = await db.execute(
        select(RenderTask).where(RenderTask.id == task_id, RenderTask.user_id == user_id)
    )
    return result.scalar_one_or_none()


async def list_tasks(
    db: AsyncSession, user_id: int, project_id: int | None = None,
) -> list[RenderTask]:
    query = select(RenderTask).where(RenderTask.user_id == user_id)
    if project_id:
        query = query.where(RenderTask.project_id == project_id)
    result = await db.execute(query.order_by(RenderTask.created_at.desc()))
    return list(result.scalars().all())
