
from datetime import date as DateValue

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    Date,
    ForeignKey,
    Integer,
    String,
    Text
)

from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship
)

from app.database import Base


class EventModel(Base):
    __tablename__ = "events"

    __table_args__ = (
        CheckConstraint("price >= 0"),
        CheckConstraint("duration > 0")
    )

    id: Mapped[int] = mapped_column(
        primary_key=True
    )

    slug: Mapped[str] = mapped_column(
        String(150),
        unique=True
    )

    title: Mapped[str] = mapped_column(
        String(200)
    )

    category: Mapped[str] = mapped_column(
        String(30),
        index=True
    )

    city: Mapped[str] = mapped_column(
        String(50),
        index=True
    )

    date: Mapped[DateValue] = mapped_column(Date)

    price: Mapped[int] = mapped_column(Integer)

    image: Mapped[str] = mapped_column(
        String(300)
    )

    description: Mapped[str] = mapped_column(Text)

    venue: Mapped[str] = mapped_column(
        String(200)
    )

    duration: Mapped[int] = mapped_column(Integer)

    sessions: Mapped[list["EventSessionModel"]] = relationship(
        back_populates="event"
    )


class EventSessionModel(Base):
    __tablename__ = "sessions"

    id: Mapped[str] = mapped_column(
        String(50),
        primary_key=True
    )

    event_id: Mapped[int] = mapped_column(
        ForeignKey("events.id"),
        index=True
    )

    date: Mapped[DateValue] = mapped_column(
        Date,
        index=True
    )

    time: Mapped[str] = mapped_column(
        String(5)
    )

    available: Mapped[bool] = mapped_column(
        Boolean,
        default=True
    )

    event: Mapped["EventModel"] = relationship(
        back_populates="sessions"
    )

    seats: Mapped[list["SessionSeatModel"]] = relationship(
        back_populates="session"
    )


class SessionSeatModel(Base):
    __tablename__ = "session_seats"

    __table_args__ = (
        CheckConstraint("price >= 0"),

        CheckConstraint(
            "tier IN ('vip', 'premium', 'standard')"
        ),

        CheckConstraint(
            "status IN ('available', 'reserved')"
        )
    )

    session_id: Mapped[str] = mapped_column(
        ForeignKey("sessions.id"),
        primary_key=True
    )

    seat_code: Mapped[str] = mapped_column(
        String(10),
        primary_key=True
    )

    row: Mapped[str] = mapped_column(
        String(2)
    )

    number: Mapped[int] = mapped_column(Integer)

    tier: Mapped[str] = mapped_column(
        String(20)
    )

    price: Mapped[int] = mapped_column(Integer)

    status: Mapped[str] = mapped_column(
        String(20)
    )

    session: Mapped["EventSessionModel"] = relationship(
        back_populates="seats"
    )
