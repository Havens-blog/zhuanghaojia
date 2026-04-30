"""Project router — CRUD for renovation projects."""

from fastapi import APIRouter, HTTPException, status

from app.auth.dependencies import CurrentUser, DBSession
from app.project import service as project_service
from app.project.schemas import (
    ProjectCreate, ProjectUpdate, ProjectRead, ProjectList,
    RoomCreate, StageUpdate, ProgressSummary,
)
from app.project import progress_service as progress_svc

router = APIRouter()


@router.post("/", response_model=ProjectRead, status_code=201)
async def create_project(data: ProjectCreate, user: CurrentUser, db: DBSession):
    return await project_service.create_project(db, user.id, data)


@router.get("/", response_model=ProjectList)
async def list_projects(user: CurrentUser, db: DBSession, limit: int = 10, offset: int = 0):
    items, total = await project_service.list_projects(db, user.id, limit, offset)
    return ProjectList(items=items, total=total)


@router.get("/{project_id}", response_model=ProjectRead)
async def get_project(project_id: int, user: CurrentUser, db: DBSession):
    project = await project_service.get_project(db, project_id, user.id)
    if not project:
        raise HTTPException(status_code=404, detail="项目不存在")
    return project


@router.put("/{project_id}", response_model=ProjectRead)
async def update_project(project_id: int, data: ProjectUpdate, user: CurrentUser, db: DBSession):
    project = await project_service.get_project(db, project_id, user.id)
    if not project:
        raise HTTPException(status_code=404, detail="项目不存在")
    return await project_service.update_project(db, project, data)


@router.post("/{project_id}/rooms", response_model=ProjectRead, status_code=201)
async def add_room(project_id: int, data: RoomCreate, user: CurrentUser, db: DBSession):
    project = await project_service.get_project_with_rooms(db, project_id, user.id)
    if not project:
        raise HTTPException(status_code=404, detail="项目不存在")
    room = await project_service.create_room(db, project_id, data)
    project.rooms.append(room)
    return project


@router.get("/{project_id}/progress", response_model=ProgressSummary)
async def get_progress(project_id: int, user: CurrentUser, db: DBSession):
    project = await project_service.get_project(db, project_id, user.id)
    if not project:
        raise HTTPException(status_code=404, detail="项目不存在")
    await progress_svc.init_stages(db, project_id)
    return await progress_svc.get_progress(db, project_id, project.budget_total)


@router.put("/{project_id}/stages/{stage_key}", response_model=ProgressSummary)
async def update_stage(
    project_id: int, stage_key: str, data: StageUpdate,
    user: CurrentUser, db: DBSession,
):
    project = await project_service.get_project(db, project_id, user.id)
    if not project:
        raise HTTPException(status_code=404, detail="项目不存在")
    await progress_svc.init_stages(db, project_id)
    stage = await progress_svc.update_stage(
        db, project_id, stage_key, data.status, data.notes,
    )
    if not stage:
        raise HTTPException(status_code=404, detail="施工阶段不存在")
    return await progress_svc.get_progress(db, project_id, project.budget_total)
