"""Enterprise model — renovation company health data."""

from datetime import datetime, timezone

from sqlalchemy import String, Integer, DateTime, Text, Boolean
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Enterprise(Base):
    __tablename__ = "enterprises"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    business_type: Mapped[str | None] = mapped_column(String(100))
    registered_capital: Mapped[str | None] = mapped_column(String(100))
    established_years: Mapped[int | None] = mapped_column()
    location: Mapped[str | None] = mapped_column(String(200))
    legal_representative: Mapped[str | None] = mapped_column(String(100))
    has_business_anomaly: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    has_admin_penalty: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    lawsuit_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    health_score: Mapped[int | None] = mapped_column()
    rating: Mapped[float | None] = mapped_column()
    completed_projects: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    data_source: Mapped[str | None] = mapped_column(String(100))
    data_updated_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc),
    )
