"""Quote and QuoteReview models — renovation quote analysis."""

from datetime import datetime, timezone

from sqlalchemy import String, Integer, Float, DateTime, ForeignKey, Text, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Quote(Base):
    __tablename__ = "quotes"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    project_id: Mapped[int | None] = mapped_column(Integer, ForeignKey("projects.id"))
    source_name: Mapped[str | None] = mapped_column(String(200))
    total_amount: Mapped[float | None] = mapped_column()
    file_url: Mapped[str | None] = mapped_column(String(500))
    raw_ocr_text: Mapped[str | None] = mapped_column(Text)
    structured_data: Mapped[str | None] = mapped_column(Text)  # JSON
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc),
    )


class QuoteReview(Base):
    __tablename__ = "quote_reviews"

    id: Mapped[int] = mapped_column(primary_key=True)
    quote_id: Mapped[int] = mapped_column(Integer, ForeignKey("quotes.id"), nullable=False)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    health_score: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    total_issues: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    issues_data: Mapped[str | None] = mapped_column(Text)  # JSON array of issues
    suggested_total: Mapped[float | None] = mapped_column()
    savings_estimate: Mapped[float | None] = mapped_column()
    status: Mapped[str] = mapped_column(
        SAEnum("analyzing", "done", "failed", name="review_status_enum"),
        nullable=False, default="analyzing",
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc),
    )
