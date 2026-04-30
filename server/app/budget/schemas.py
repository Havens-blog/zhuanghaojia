"""Budget item schemas."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class BudgetItemCreate(BaseModel):
    category: str = Field(min_length=1, max_length=100)
    planned_amount: float = Field(ge=0)
    actual_amount: float = Field(default=0, ge=0)
    notes: str | None = None


class BudgetItemUpdate(BaseModel):
    planned_amount: float | None = Field(default=None, ge=0)
    actual_amount: float | None = Field(default=None, ge=0)
    notes: str | None = None


class BudgetItemRead(BaseModel):
    id: int
    project_id: int
    category: str
    planned_amount: float
    actual_amount: float
    notes: str | None
    created_at: datetime
    updated_at: datetime
    model_config = ConfigDict(from_attributes=True)


class BudgetSummary(BaseModel):
    total_planned: float
    total_actual: float
    remaining: float
    over_budget: bool
    items: list[BudgetItemRead]
    alerts: list[dict]
