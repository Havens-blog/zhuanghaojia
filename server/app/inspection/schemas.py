"""Inspection schemas."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class InspectionCreate(BaseModel):
    project_id: int | None = None
    stage_key: str = Field(min_length=1, max_length=50)
    photo_uris: list[str] = Field(min_length=1, max_length=10)


class CheckItem(BaseModel):
    title: str
    desc: str
    status: str


class InspectionRead(BaseModel):
    id: int
    user_id: int
    project_id: int | None
    stage_key: str
    photo_urls: str
    checks: str | None
    status: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class InspectionListResponse(BaseModel):
    items: list[InspectionRead]
    total: int
