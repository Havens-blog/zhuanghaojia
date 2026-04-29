"""Enterprise schemas — public read-only endpoints."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict


class EnterpriseRead(BaseModel):
    id: int
    name: str
    business_type: str | None
    registered_capital: str | None
    established_years: int | None
    location: str | None
    legal_representative: str | None
    has_business_anomaly: bool
    has_admin_penalty: bool
    lawsuit_count: int
    health_score: int | None
    rating: float | None
    completed_projects: int
    data_source: str | None
    data_updated_at: datetime | None
    model_config = ConfigDict(from_attributes=True)


class EnterpriseListItem(BaseModel):
    id: int
    name: str
    business_type: str | None
    location: str | None
    health_score: int | None
    rating: float | None
    completed_projects: int
    model_config = ConfigDict(from_attributes=True)


class EnterpriseSearchResponse(BaseModel):
    items: list[EnterpriseListItem]
    total: int
