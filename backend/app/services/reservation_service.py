
import sqlite3

from fastapi import HTTPException

from sqlalchemy import select, update
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import Session

from app.models.account import UserModel

from app.models.booking import (
    BookingModel,
    BookingSeatModel,
    PaymentModel
)

from app.models.event import (
    EventSessionModel,
    SessionSeatModel
)

from app.repositories.event_repository import list_seats

from app.schemas.booking import (
    BookingCreateRequest,
    BookingCreateResponse
)


DEMO_PHONE = "09000000000"


def get_or_create_demo_user(
    db: Session
) -> UserModel:

    statement = select(UserModel).where(
        UserModel.phone == DEMO_PHONE
    )

    user = db.scalar(statement)

    if user is None:

        user = UserModel(
            phone=DEMO_PHONE,
            name="PULSE Demo User"
        )

        db.add(user)
        db.flush()

    return user


def create_booking(
    db: Session,
    payload: BookingCreateRequest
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
                        detail="Session is unavailable"
                    )

                existing_seats = list_seats(
                    db=db,
                    session_id=payload.sessionId,
                    seat_codes=selected_ids
                )

                if len(existing_seats) != len(selected_ids):
                    raise HTTPException(
                        status_code=422,
                        detail="Invalid seat selection"
                    )

                raise HTTPException(
                    status_code=409,
                    detail="Some seats are no longer available"
                )

            selected_seats = list_seats(
                db=db,
                session_id=payload.sessionId,
                seat_codes=selected_ids
            )

            user = get_or_create_demo_user(db)

            total_price = sum(
                seat.price
                for seat in selected_seats
            )

            booking = BookingModel(
                user_id=user.id,
                session_id=payload.sessionId,
                total_price=total_price,
                status="confirmed"
            )

            db.add(booking)
            db.flush()

            for seat in selected_seats:

                booking_seat = BookingSeatModel(
                    booking_id=booking.id,
                    session_id=payload.sessionId,
                    seat_code=seat.seat_code,
                    price=seat.price
                )

                db.add(booking_seat)

            payment = PaymentModel(
                booking_id=booking.id,
                amount=total_price,
                status="succeeded",
                mode="simulation"
            )

            db.add(payment)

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
                detail="Database is busy. Please try again.",
                headers={"Retry-After": "1"}
            ) from error

        raise
