"""Render router — AI render task management."""

from typing import Annotated

from fastapi import APIRouter, HTTPException, Depends

from app.auth.dependencies import CurrentUser, DBSession
from app.render import service as render_service
from app.render.schemas import RenderTaskCreate, RenderTaskRead, RenderTaskList
from app.core.usage import check_render_limit
from app.auth.models import User

router = APIRouter()


@router.post("/tasks", response_model=RenderTaskRead, status_code=201)
async def create_render_task(
    data: RenderTaskCreate,
    user: Annotated[User, Depends(check_render_limit)],
    db: DBSession,
):
    task = await render_service.create_task(db, user.id, data)
    task = await render_service.process_task(db, task.id)
    return await render_service.get_task(db, task.id, user.id)


@router.get("/tasks/{task_id}", response_model=RenderTaskRead)
async def get_render_task(task_id: int, user: CurrentUser, db: DBSession):
    task = await render_service.get_task(db, task_id, user.id)
    if not task:
        raise HTTPException(status_code=404, detail="渲染任务不存在")
    return task


@router.get("/tasks", response_model=RenderTaskList)
async def list_render_tasks(user: CurrentUser, db: DBSession, project_id: int | None = None):
    items = await render_service.list_tasks(db, user.id, project_id)
    return RenderTaskList(items=items, total=len(items))
