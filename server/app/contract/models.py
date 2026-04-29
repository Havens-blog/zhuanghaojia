"""Contract and ContractReview models — contract risk analysis."""

from datetime import datetime, timezone

from sqlalchemy import String, Integer, DateTime, ForeignKey, Text, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Contract(Base):
    __tablename__ = "contracts"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    project_id: Mapped[int | None] = mapped_column(Integer, ForeignKey("projects.id"))
    file_url: Mapped[str | None] = mapped_column(String(500))
    raw_ocr_text: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc),
    )


class ContractReview(Base):
    __tablename__ = "contract_reviews"

    id: Mapped[int] = mapped_column(primary_key=True)
    contract_id: Mapped[int] = mapped_column(Integer, ForeignKey("contracts.id"), nullable=False)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    safety_score: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    unfair_clause_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    missing_guarantee_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    risk_items: Mapped[str | None] = mapped_column(Text)  # JSON array
    status: Mapped[str] = mapped_column(
        SAEnum("analyzing", "done", "failed", name="contract_review_status_enum"),
        nullable=False, default="analyzing",
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc),
    )
