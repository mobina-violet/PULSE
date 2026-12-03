
from datetime import datetime

from sqlalchemy import (
    DateTime,
    ForeignKey,
    String,
    func
)

from sqlalchemy.orm import (
    Mapped,
    mapped_column
)

from app.database import Base


class UserModel(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(
        primary_key=True
    )

    phone: Mapped[str] = mapped_column(
        String(20),
        unique=True
    )

    name: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        server_default=func.current_timestamp()
    )


class FavoriteModel(Base):
    __tablename__ = "favorites"

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        primary_key=True
    )

    event_id: Mapped[int] = mapped_column(
        ForeignKey("events.id"),
        primary_key=True,
        index=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        server_default=func.current_timestamp()
    )
