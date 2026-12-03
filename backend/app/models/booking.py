
from datetime import datetime

from sqlalchemy import (
    CheckConstraint,
    DateTime,
    ForeignKey,
    ForeignKeyConstraint,
    Index,
    Integer,
    String,
    UniqueConstraint,
    func,
    text
)

from sqlalchemy.orm import (
    Mapped,
    mapped_column
)

from app.database import Base


class BookingModel(Base):
    __tablename__ = "bookings"

    __table_args__ = (
        UniqueConstraint("id", "session_id"),

        CheckConstraint("total_price >= 0"),

        CheckConstraint(
            "status IN ('pending', 'confirmed', 'cancelled')"
        )
    )

    id: Mapped[int] = mapped_column(
        primary_key=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        index=True
    )

    session_id: Mapped[str] = mapped_column(
        ForeignKey("sessions.id"),
        index=True
    )

    total_price: Mapped[int] = mapped_column(
        Integer
    )

    status: Mapped[str] = mapped_column(
        String(20),
        default="pending"
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        server_default=func.current_timestamp()
    )


class BookingSeatModel(Base):
    __tablename__ = "booking_seats"

    __table_args__ = (
        ForeignKeyConstraint(
            ["booking_id", "session_id"],
            ["bookings.id", "bookings.session_id"]
        ),

        ForeignKeyConstraint(
            ["session_id", "seat_code"],
            [
                "session_seats.session_id",
                "session_seats.seat_code"
            ]
        ),

        CheckConstraint("price >= 0"),

        Index(
            "uq_active_session_seat",
            "session_id",
            "seat_code",
            unique=True,
            sqlite_where=text(
                "released_at IS NULL"
            ),
            postgresql_where=text(
                "released_at IS NULL"
            )
        )
    )

    booking_id: Mapped[int] = mapped_column(
        primary_key=True
    )

    session_id: Mapped[str] = mapped_column(
        String(50)
    )

    seat_code: Mapped[str] = mapped_column(
        String(10),
        primary_key=True
    )

    price: Mapped[int] = mapped_column(
        Integer
    )

    released_at: Mapped[datetime | None] = mapped_column(
        DateTime,
        nullable=True
    )


class PaymentModel(Base):
    __tablename__ = "payments"

    __table_args__ = (
        CheckConstraint("amount >= 0"),

        CheckConstraint(
            "status IN ('pending', 'succeeded', 'failed')"
        ),

        CheckConstraint(
            "mode = 'simulation'"
        )
    )

    id: Mapped[int] = mapped_column(
        primary_key=True
    )

    booking_id: Mapped[int] = mapped_column(
        ForeignKey("bookings.id"),
        unique=True
    )

    amount: Mapped[int] = mapped_column(
        Integer
    )

    status: Mapped[str] = mapped_column(
        String(20),
        default="pending"
    )

    mode: Mapped[str] = mapped_column(
        String(20),
        default="simulation"
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        server_default=func.current_timestamp()
    )
