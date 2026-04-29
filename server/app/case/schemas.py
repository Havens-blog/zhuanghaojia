"""Case schemas — public read-only endpoints."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict


class CaseCostRead(BaseModel):
    id: int
    category: str
    amount: float
    notes: str | None
    model_config = ConfigDict(from_attributes=True)


class CaseRead(BaseModel):
    id: int
    title: str
    style: str
    city: str | None
    district: str | None
    area: float
    total_cost: float
    contract_type: str
    duration_days: int | None
    photo_urls: str | None
    description: str | None
    is_verified: bool
    author_name: str | None
    rating: float | None
    review_count: int
    costs: list[CaseCostRead] = []
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class CaseListItem(BaseModel):
    """Truncated fields for list views."""
    id: int
    title: str
    style: str
    city: str | None
    district: str | None
    area: float
    total_cost: float
    contract_type: str
    rating: float | None
    review_count: int
    is_verified: bool
    model_config = ConfigDict(from_attributes=True)


class CaseListResponse(BaseModel):
    items: list[CaseListItem]
    total: int
