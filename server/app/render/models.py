"""Render task model — AI render generation jobs."""

from datetime import datetime, timezone

from sqlalchemy import String, Integer, Float, DateTime, ForeignKey, Text, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class RenderTask(Base):
    __tablename__ = "render_tasks"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    room_id: Mapped[int | None] = mapped_column(Integer, ForeignKey("rooms.id"))
    project_id: Mapped[int | None] = mapped_column(Integer, ForeignKey("projects.id"))
    room_type: Mapped[str] = mapped_column(String(50), nullable=False)
    style: Mapped[str] = mapped_column(String(50), nullable=False)
    input_photo_urls: Mapped[str] = mapped_column(Text, nullable=False)  # JSON array
    status: Mapped[str] = mapped_column(
        SAEnum("pending", "processing", "done", "failed", name="render_status_enum"),
        nullable=False, default="pending",
    )
    progress: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    result_image_urls: Mapped[str | None] = mapped_column(Text)  # JSON array
    budget_estimate: Mapped[str | None] = mapped_column(Text)  # JSON object
    render_count: Mapped[int] = mapped_column(Integer, nullable=False, default=4)
    error_message: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc),
    )
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
