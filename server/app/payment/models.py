"""Payment model — subscription and one-time payments."""

from datetime import datetime, timezone

from sqlalchemy import String, Integer, Float, DateTime, ForeignKey, Text, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Payment(Base):
    __tablename__ = "payments"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    amount: Mapped[float] = mapped_column(nullable=False)
    currency: Mapped[str] = mapped_column(String(3), nullable=False, default="CNY")
    payment_type: Mapped[str] = mapped_column(
        SAEnum("subscription_pro", "one_time_inspection", "one_time_contract", name="payment_type_enum"),
        nullable=False,
    )
    platform: Mapped[str] = mapped_column(
        SAEnum("ios_iap", "wechat", "alipay", name="payment_platform_enum"),
        nullable=False,
    )
    status: Mapped[str] = mapped_column(
        SAEnum("pending", "completed", "failed", "refunded", name="payment_status_enum"),
        nullable=False, default="pending",
    )
    transaction_id: Mapped[str | None] = mapped_column(String(200))
    receipt_data: Mapped[str | None] = mapped_column(Text)
    notes: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc),
    )
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
