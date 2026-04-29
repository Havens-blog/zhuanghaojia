"""Material schemas — public read-only endpoints."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict


class MaterialPriceRead(BaseModel):
    id: int
    channel: str
    price: float
    unit: str
    url: str | None
    collected_at: datetime
    model_config = ConfigDict(from_attributes=True)


class MaterialRead(BaseModel):
    id: int
    name: str
    brand: str | None
    model: str | None
    category: str
    specification: str | None
    image_url: str | None
    is_active: bool
    prices: list[MaterialPriceRead] = []
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class MaterialListItem(BaseModel):
    """Truncated for search results — prices included for comparison cards."""
    id: int
    name: str
    brand: str | None
    model: str | None
    category: str
    specification: str | None
    prices: list[MaterialPriceRead] = []
    model_config = ConfigDict(from_attributes=True)


class MaterialSearchResponse(BaseModel):
    items: list[MaterialListItem]
    total: int
