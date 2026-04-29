"""Project router — renovation project CRUD."""

from fastapi import APIRouter

router = APIRouter()


@router.post("/")
async def create_project():
    """Create a new renovation project."""
    return {"message": "TODO: implement project creation"}


@router.get("/{project_id}")
async def get_project(project_id: int):
    """Get project detail with rooms and progress."""
    return {"message": "TODO: implement project query", "project_id": project_id}


@router.put("/{project_id}")
async def update_project(project_id: int):
    """Update project details."""
    return {"message": "TODO: implement project update", "project_id": project_id}
