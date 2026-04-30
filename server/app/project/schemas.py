"""Project and Room schemas."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ProjectCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    area: float | None = None
    address: str | None = None
    style: str | None = None
    budget_total: float | None = None
    status: str = "planning"
    start_date: datetime | None = None
    expected_end_date: datetime | None = None
    notes: str | None = None


class ProjectUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    area: float | None = None
    style: str | None = None
    budget_total: float | None = None
    status: str | None = None
    notes: str | None = None


class RoomCreate(BaseModel):
    room_type: str
    name: str = Field(min_length=1, max_length=100)
    area: float | None = None
    notes: str | None = None


class RoomRead(BaseModel):
    id: int
    room_type: str
    name: str
    area: float | None
    photo_urls: str | None
    notes: str | None
    model_config = ConfigDict(from_attributes=True)


class ProjectRead(BaseModel):
    id: int
    title: str
    area: float | None
    address: str | None
    style: str | None
    budget_total: float | None
    status: str
    start_date: datetime | None
    expected_end_date: datetime | None
    notes: str | None
    rooms: list[RoomRead] = []
    created_at: datetime
    updated_at: datetime
    model_config = ConfigDict(from_attributes=True)


class ProjectList(BaseModel):
    items: list[ProjectRead]
    total: int


class StageUpdate(BaseModel):
    status: str = Field(pattern=r"^(pending|in_progress|completed)$")
    notes: str | None = None


class StageRead(BaseModel):
    id: int
    stage_key: str
    stage_name: str
    status: str
    payment_ratio: float
    notes: str | None
    started_at: str | None
    completed_at: str | None


class ProgressSummary(BaseModel):
    total_stages: int
    completed: int
    in_progress: int
    progress_pct: int
    current_stage: str | None
    stages: list[StageRead]
    payment_reminder: dict | None = None
