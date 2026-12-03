
from typing import Annotated

from fastapi import (
    APIRouter,
    HTTPException,
    Depends
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.event import SessionSeatModel

from app.schemas.event import (
    Event,
    EventSession,
    Seat,
    SessionDetails,
    BookingQuoteRequest,
    BookingQuoteResponse
)

from app.repositories.event_repository import (
    find_session,
    list_seats
)


router = APIRouter(
    prefix="/api/v1",
    tags=["Booking"]
)


DatabaseSession = Annotated[
    Session,
    Depends(get_db)
]


def to_seat_schema(
    seat: SessionSeatModel
) -> Seat:

    return Seat(
        id=seat.seat_code,
        row=seat.row,
        number=seat.number,
        tier=seat.tier,
        price=seat.price,
        status=seat.status
    )


@router.get(
    "/sessions/{session_id}",
    response_model=SessionDetails
)
def get_session(
    session_id: str,
    db: DatabaseSession
):

    session = find_session(
        db,
        session_id
    )

    if session is None:
        raise HTTPException(
            status_code=404,
            detail="Session not found"
        )

    return SessionDetails(
        event=Event.model_validate(
            session.event,
            from_attributes=True
        ),

        session=EventSession.model_validate(
            session,
            from_attributes=True
        )
    )


@router.get(
    "/sessions/{session_id}/seats",
    response_model=list[Seat]
)
def get_seats(
    session_id: str,
    db: DatabaseSession
):

    session = find_session(
        db,
        session_id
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

    seats = list_seats(
        db,
        session_id
    )

    return [
        to_seat_schema(seat)
        for seat in seats
    ]


@router.post(
    "/bookings/quote",
    response_model=BookingQuoteResponse
)
def get_booking_quote(
    payload: BookingQuoteRequest,
    db: DatabaseSession
):

    session = find_session(
        db,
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

    selected_ids = set(payload.seats)

    if len(selected_ids) != len(payload.seats):
        raise HTTPException(
            status_code=422,
            detail="Duplicate seats"
        )

    selected_seats = list_seats(
        db=db,
        session_id=session.id,
        seat_codes=selected_ids
    )

    if len(selected_seats) != len(selected_ids):
        raise HTTPException(
            status_code=422,
            detail="Invalid seat selection"
        )

    if any(
        seat.status == "reserved"
        for seat in selected_seats
    ):
        raise HTTPException(
            status_code=409,
            detail="Some seats are reserved"
        )

    total_price = sum(
        seat.price
        for seat in selected_seats
    )

    return BookingQuoteResponse(
        sessionId=session.id,

        seats=[
            to_seat_schema(seat)
            for seat in selected_seats
        ],

        totalPrice=total_price
    )
