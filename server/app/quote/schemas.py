"""Quote and QuoteReview schemas."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class QuoteUpload(BaseModel):
    source_name: str | None = None
    total_amount: float | None = None
    raw_text: str | None = None
    project_id: int | None = None


class QuoteRead(BaseModel):
    id: int
    user_id: int
    project_id: int | None
    source_name: str | None
    total_amount: float | None
    file_url: str | None
    structured_data: str | None
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class QuoteReviewRead(BaseModel):
    id: int
    quote_id: int
    health_score: int
    total_issues: int
    issues_data: str | None
    suggested_total: float | None
    savings_estimate: float | None
    status: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class QuoteListResponse(BaseModel):
    items: list[QuoteRead]
    total: int


class QuoteCompareRequest(BaseModel):
    quote_ids: list[int] = Field(min_length=2, max_length=5)


class QuoteCompareItem(BaseModel):
    quote_id: int
    source_name: str | None
    total_amount: float | None
    health_score: int | None
    total_issues: int | None
    suggested_total: float | None
    savings_estimate: float | None


class QuoteCompareResponse(BaseModel):
    items: list[QuoteCompareItem]
    recommended_id: int | None = None
