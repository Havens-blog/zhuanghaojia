"""Project service — CRUD operations for renovation projects."""

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.project.models import Project, Room
from app.project.schemas import ProjectCreate, ProjectUpdate, RoomCreate


async def create_project(db: AsyncSession, user_id: int, data: ProjectCreate) -> Project:
    project = Project(user_id=user_id, **data.model_dump())
    db.add(project)
    await db.commit()
    result = await db.execute(
        select(Project).options(selectinload(Project.rooms)).where(Project.id == project.id)
    )
    return result.scalar_one()


async def get_project(db: AsyncSession, project_id: int, user_id: int) -> Project | None:
    result = await db.execute(
        select(Project).options(selectinload(Project.rooms))
        .where(Project.id == project_id, Project.user_id == user_id)
    )
    return result.scalar_one_or_none()


async def update_project(db: AsyncSession, project: Project, data: ProjectUpdate) -> Project:
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(project, key, value)
    await db.commit()
    await db.refresh(project)
    return project


async def list_projects(
    db: AsyncSession, user_id: int, limit: int = 10, offset: int = 0,
) -> tuple[list[Project], int]:
    count_result = await db.execute(
        select(func.count()).select_from(Project).where(Project.user_id == user_id)
    )
    total = count_result.scalar_one()

    result = await db.execute(
        select(Project).options(selectinload(Project.rooms))
        .where(Project.user_id == user_id)
        .order_by(Project.created_at.desc())
        .limit(limit).offset(offset)
    )
    return list(result.scalars().all()), total


async def create_room(db: AsyncSession, project_id: int, data: RoomCreate) -> Room:
    room = Room(project_id=project_id, **data.model_dump())
    db.add(room)
    await db.commit()
    await db.refresh(room)
    return room


async def get_project_with_rooms(db: AsyncSession, project_id: int, user_id: int) -> Project | None:
    result = await db.execute(
        select(Project).options(selectinload(Project.rooms))
        .where(Project.id == project_id, Project.user_id == user_id)
        .execution_options(populate_existing=True)
    )
    return result.scalar_one_or_none()
