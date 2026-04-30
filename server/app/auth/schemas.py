"""Auth schemas — separate input/output per Pydantic best practices."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class SmsCodeRequest(BaseModel):
    phone: str = Field(pattern=r"^1[3-9]\d{9}$")


class LoginRequest(BaseModel):
    phone: str = Field(pattern=r"^1[3-9]\d{9}$")
    code: str = Field(min_length=4, max_length=6)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: "UserRead"


class UserRead(BaseModel):
    id: int
    phone: str
    nickname: str
    avatar_url: str | None = None
    membership: str
    membership_expires_at: datetime | None = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class UserUpdate(BaseModel):
    nickname: str | None = Field(default=None, min_length=1, max_length=50)
    avatar_url: str | None = None


class UsageItem(BaseModel):
    used: int
    limit: int | None = None


class UsageSummary(BaseModel):
    membership: str
    render: UsageItem
    quote_review: UsageItem
    inspection: UsageItem
