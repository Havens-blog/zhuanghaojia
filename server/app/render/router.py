"""Render router — AI render task management."""

from fastapi import APIRouter

router = APIRouter()


@router.post("/tasks")
async def create_render_task():
    """Create a new AI render task."""
    return {"message": "TODO: implement render task creation"}


@router.get("/tasks/{task_id}")
async def get_render_task(task_id: int):
    """Get render task status and results."""
    return {"message": "TODO: implement render task query", "task_id": task_id}
