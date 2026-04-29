"""RenderTask schemas."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class RenderTaskCreate(BaseModel):
    room_type: str = Field(min_length=1)
    style: str = Field(min_length=1)
    photo_uris: list[str] = []
    project_id: int | None = None
    room_id: int | None = None
    render_count: int = Field(default=4, ge=1, le=8)


class RenderTaskRead(BaseModel):
    id: int
    user_id: int
    room_id: int | None
    project_id: int | None
    room_type: str
    style: str
    input_photo_urls: str
    status: str
    progress: int
    result_image_urls: str | None
    budget_estimate: str | None
    render_count: int
    error_message: str | None
    created_at: datetime
    completed_at: datetime | None
    model_config = ConfigDict(from_attributes=True)


class RenderTaskList(BaseModel):
    items: list[RenderTaskRead]
    total: int
