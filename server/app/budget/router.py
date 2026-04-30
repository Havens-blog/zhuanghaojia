"""Budget item router — CRUD and overspending alerts."""

from fastapi import APIRouter, HTTPException

from app.auth.dependencies import CurrentUser, DBSession
from app.project import service as project_service
from app.budget import service as budget_service
from app.budget.schemas import (
    BudgetItemCreate, BudgetItemUpdate, BudgetItemRead, BudgetSummary,
)

router = APIRouter()


async def _check_project(project_id: int, user, db):
    project = await project_service.get_project(db, project_id, user.id)
    if not project:
        raise HTTPException(status_code=404, detail="项目不存在")
    return project


@router.post("/", response_model=BudgetItemRead, status_code=201)
async def create_budget_item(
    project_id: int, data: BudgetItemCreate, user: CurrentUser, db: DBSession,
):
    await _check_project(project_id, user, db)
    return await budget_service.create_item(db, project_id, data)


@router.get("/", response_model=BudgetSummary)
async def get_budget_summary(project_id: int, user: CurrentUser, db: DBSession):
    await _check_project(project_id, user, db)
    summary = await budget_service.get_summary(db, project_id)
    summary["items"] = [
        BudgetItemRead.model_validate(i) for i in summary["items"]
    ]
    return summary


@router.put("/{item_id}", response_model=BudgetItemRead)
async def update_budget_item(
    project_id: int, item_id: int,
    data: BudgetItemUpdate, user: CurrentUser, db: DBSession,
):
    await _check_project(project_id, user, db)
    item = await budget_service.update_item(db, item_id, data)
    if not item:
        raise HTTPException(status_code=404, detail="预算项不存在")
    return item
