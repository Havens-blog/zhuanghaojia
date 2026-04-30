"""Price correction schemas."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class PriceCorrectionCreate(BaseModel):
    channel: str = Field(min_length=1, max_length=100)
    suggested_price: float = Field(gt=0)
    notes: str | None = None


class PriceCorrectionRead(BaseModel):
    id: int
    material_id: int
    channel: str
    suggested_price: float
    notes: str | None
    status: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)
