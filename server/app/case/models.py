"""Case and CaseCost models — real renovation case data."""

from datetime import datetime, timezone

from sqlalchemy import String, Integer, Float, DateTime, ForeignKey, Text, Boolean, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Case(Base):
    __tablename__ = "cases"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    style: Mapped[str] = mapped_column(String(50), nullable=False)
    city: Mapped[str | None] = mapped_column(String(100))
    district: Mapped[str | None] = mapped_column(String(100))
    area: Mapped[float] = mapped_column(nullable=False)
    total_cost: Mapped[float] = mapped_column(nullable=False)
    contract_type: Mapped[str] = mapped_column(
        SAEnum("full", "half", "clear", name="contract_type_enum"),
        nullable=False, default="full",
    )
    duration_days: Mapped[int | None] = mapped_column()
    photo_urls: Mapped[str | None] = mapped_column(Text)  # JSON array
    description: Mapped[str | None] = mapped_column(Text)
    is_verified: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    author_name: Mapped[str | None] = mapped_column(String(100))
    rating: Mapped[float | None] = mapped_column()
    review_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc),
    )

    costs: Mapped[list["CaseCost"]] = relationship(back_populates="case", cascade="all, delete-orphan")


class CaseCost(Base):
    __tablename__ = "case_costs"

    id: Mapped[int] = mapped_column(primary_key=True)
    case_id: Mapped[int] = mapped_column(Integer, ForeignKey("cases.id"), nullable=False)
    category: Mapped[str] = mapped_column(String(100), nullable=False)
    amount: Mapped[float] = mapped_column(nullable=False)
    notes: Mapped[str | None] = mapped_column(Text)

    case: Mapped["Case"] = relationship(back_populates="costs")
