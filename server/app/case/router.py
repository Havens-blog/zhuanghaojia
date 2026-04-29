"""Case router — real renovation cases."""

from fastapi import APIRouter

router = APIRouter()


@router.get("/")
async def list_cases(style: str = "", city: str = "", limit: int = 10):
    """List cases with optional filters."""
    return {"message": "TODO: implement case listing"}


@router.get("/{case_id}")
async def get_case(case_id: int):
    """Get case detail with cost breakdown."""
    return {"message": "TODO: implement case detail", "case_id": case_id}
