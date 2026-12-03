
import sqlite3

from fastapi import HTTPException
from sqlalchemy import select, update
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import Session

from app.models.booking import (
    BookingModel,
    BookingSeatModel,
    PaymentModel
)

from app.models.event import (
    EventModel,
    EventSessionModel,
    SessionSeatModel
)

from app.repositories.event_repository import list_seats

from app.schemas.booking import (
    BookingCreateRequest,
    BookingCreateResponse,
    BookingReadResponse
)


def create_booking(
    db: Session,
    payload: BookingCreateRequest,
    user_id: int
) -> BookingCreateResponse:

    selected_ids = set(payload.seats)

    if len(selected_ids) != len(payload.seats):
        raise HTTPException(
            status_code=422,
            detail="Duplicate seats"
        )

    try:
        with db.begin():

            seat_table = SessionSeatModel.__table__

            available_session = (
                select(EventSessionModel.id)
                .where(
                    EventSessionModel.id == payload.sessionId,
                    EventSessionModel.available.is_(True)
                )
                .exists()
            )

            statement = (
                update(seat_table)
                .where(
                    seat_table.c.session_id == payload.sessionId,
                    seat_table.c.seat_code.in_(selected_ids),
                    seat_table.c.status == "available",
                    available_session
                )
                .values(status="reserved")
            )

            result = db.execute(statement)

            if result.rowcount != len(selected_ids):

                session = db.get(
                    EventSessionModel,
                    payload.sessionId
                )

                if session is None:
                    raise HTTPException(
                        status_code=404,
                        detail="Session not found"
                    )

                if not session.available:
                    raise HTTPException(
                        status_code=409,
                        detail="Session unavailable"
                    )

                existing_seats = list_seats(
                    db=db,
                    session_id=payload.sessionId,
                    seat_codes=selected_ids
                )

                if len(existing_seats) != len(selected_ids):
                    raise HTTPException(
                        status_code=422,
                        detail="Invalid seats"
                    )

                raise HTTPException(
                    status_code=409,
                    detail="Seats are no longer available"
                )

            selected_seats = list_seats(
                db=db,
                session_id=payload.sessionId,
                seat_codes=selected_ids
            )

            total_price = sum(
                seat.price for seat in selected_seats
            )

            booking = BookingModel(
                user_id=user_id,
                session_id=payload.sessionId,
                total_price=total_price,
                status="confirmed"
            )

            db.add(booking)
            db.flush()

            for seat in selected_seats:

                db.add(
                    BookingSeatModel(
                        booking_id=booking.id,
                        session_id=payload.sessionId,
                        seat_code=seat.seat_code,
                        price=seat.price
                    )
                )

            db.add(
                PaymentModel(
                    booking_id=booking.id,
                    amount=total_price,
                    status="succeeded",
                    mode="simulation"
                )
            )

            response = BookingCreateResponse(
                bookingId=booking.id,
                sessionId=payload.sessionId,
                seats=[
                    seat.seat_code
                    for seat in selected_seats
                ],
                totalPrice=total_price,
                status="confirmed",
                paymentStatus="succeeded",
                paymentMode="simulation"
            )

        return response

    except OperationalError as error:

        error_code = getattr(
            error.orig,
            "sqlite_errorcode",
            0
        )

        if (error_code & 0xFF) in (
            sqlite3.SQLITE_BUSY,
            sqlite3.SQLITE_LOCKED
        ):
            raise HTTPException(
                status_code=503,
                detail="Database is busy",
                headers={"Retry-After": "1"}
            ) from error

        raise


def get_user_bookings(
    db: Session,
    user_id: int,
    booking_id: int | None = None
) -> list[BookingReadResponse]:

    statement = (
        select(
            BookingModel,
            EventSessionModel,
            EventModel
        )
        .select_from(BookingModel)
        .join(
            EventSessionModel,
            BookingModel.session_id == EventSessionModel.id
        )
        .join(
            EventModel,
            EventSessionModel.event_id == EventModel.id
        )
        .join(
            PaymentModel,
            PaymentModel.booking_id == BookingModel.id
        )
        .where(
            BookingModel.user_id == user_id,
            BookingModel.status == "confirmed",
            PaymentModel.status == "succeeded",
            PaymentModel.mode == "simulation"
        )
        .order_by(BookingModel.id.desc())
    )

    if booking_id is not None:

        statement = statement.where(
            BookingModel.id == booking_id
        )

    rows = db.execute(statement).all()

    bookings = []

    for booking, session, event in rows:

        seats = db.scalars(
            select(BookingSeatModel.seat_code)
            .where(
                BookingSeatModel.booking_id == booking.id
            )
            .order_by(BookingSeatModel.seat_code)
        ).all()

        bookings.append(
            BookingReadResponse(
                bookingId=booking.id,
                sessionId=session.id,
                seats=list(seats),
                totalPrice=booking.total_price,
                status="confirmed",
                paymentStatus="succeeded",
                paymentMode="simulation",
                eventTitle=event.title,
                venue=event.venue,
                date=session.date,
                time=session.time
            )
        )

    return bookings
