"""Project router — CRUD for renovation projects."""

from fastapi import APIRouter, HTTPException, status

from app.auth.dependencies import CurrentUser, DBSession
from app.project import service as project_service
from app.project.schemas import (
    ProjectCreate, ProjectUpdate, ProjectRead, ProjectList,
)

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
