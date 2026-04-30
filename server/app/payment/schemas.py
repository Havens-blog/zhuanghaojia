"""Payment schemas."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class PaymentCreate(BaseModel):
    payment_type: str = Field(pattern=r"^(subscription_pro|one_time_inspection|one_time_contract)$")
    platform: str = Field(pattern=r"^(ios_iap|wechat|alipay)$")
    amount: float = Field(gt=0)


class PaymentRead(BaseModel):
    id: int
    user_id: int
    amount: float
    currency: str
    payment_type: str
    platform: str
    status: str
    transaction_id: str | None
    notes: str | None
    created_at: datetime
    completed_at: datetime | None
    model_config = ConfigDict(from_attributes=True)


class InspectionBookingRead(BaseModel):
    id: int
    status: str
    amount: float
    message: str
    payment_id: int
