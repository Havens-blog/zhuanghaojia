"""Contract and ContractReview schemas."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict


class ContractRead(BaseModel):
    id: int
    user_id: int
    project_id: int | None
    file_url: str | None
    raw_ocr_text: str | None
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class ContractReviewRead(BaseModel):
    id: int
    contract_id: int
    safety_score: int
    unfair_clause_count: int
    missing_guarantee_count: int
    risk_items: str | None
    status: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class ContractListResponse(BaseModel):
    items: list[ContractRead]
    total: int
