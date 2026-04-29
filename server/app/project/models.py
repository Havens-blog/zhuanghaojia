"""Project and Room models — a user's renovation project and its rooms."""

from datetime import datetime, timezone

from sqlalchemy import String, Integer, DateTime, ForeignKey, Text, Enum as SAEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Project(Base):
    __tablename__ = "projects"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    area: Mapped[float | None] = mapped_column()
    address: Mapped[str | None] = mapped_column(String(500))
    style: Mapped[str | None] = mapped_column(String(50))
    budget_total: Mapped[float | None] = mapped_column()
    status: Mapped[str] = mapped_column(
        SAEnum("planning", "in_progress", "completed", "paused", name="project_status_enum"),
        nullable=False, default="planning",
    )
    start_date: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    expected_end_date: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    notes: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc),
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False,
        default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc),
    )

    rooms: Mapped[list["Room"]] = relationship(back_populates="project", cascade="all, delete-orphan")


class Room(Base):
    __tablename__ = "rooms"

    id: Mapped[int] = mapped_column(primary_key=True)
    project_id: Mapped[int] = mapped_column(Integer, ForeignKey("projects.id"), nullable=False)
    room_type: Mapped[str] = mapped_column(
        SAEnum(
            "living_room", "master_bedroom", "bedroom", "kitchen",
            "bathroom", "balcony", "study", "dining_room", name="room_type_enum",
        ),
        nullable=False,
    )
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    area: Mapped[float | None] = mapped_column()
    photo_urls: Mapped[str | None] = mapped_column(Text)  # JSON array stored as text
    notes: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc),
    )

    project: Mapped["Project"] = relationship(back_populates="rooms")
