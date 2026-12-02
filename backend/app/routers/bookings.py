
from fastapi import APIRouter, HTTPException

from app.data.events_data import find_session

from app.schemas.event import (
    Seat,
    SessionDetails,
    BookingQuoteRequest,
    BookingQuoteResponse
)

from app.services.booking_service import generate_seats


router = APIRouter(
    prefix="/api/v1",
    tags=["Booking"]
)


@router.get(
    "/sessions/{session_id}",
    response_model=SessionDetails
)
def get_session(session_id: str):

    result = find_session(session_id)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Session not found"
        )

    event, session = result

    return SessionDetails(
        event=event,
        session=session
    )


@router.get(
    "/sessions/{session_id}/seats",
    response_model=list[Seat]
)
def get_seats(session_id: str):

    result = find_session(session_id)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Session not found"
        )

    event, session = result

    if not session.available:
        raise HTTPException(
            status_code=409,
            detail="Session is unavailable"
        )

    return generate_seats(
        event.price,
        session.id
    )


@router.post(
    "/bookings/quote",
    response_model=BookingQuoteResponse
)
def get_booking_quote(
    payload: BookingQuoteRequest
):

    result = find_session(payload.sessionId)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Session not found"
        )
#باز کردن و دریافت مقادیر تاپل
    event, session = result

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

    seats = generate_seats(
        event.price,
        session.id
    )

    selected_seats = [
        seat
        for seat in seats
        if seat.id in selected_ids
    ]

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
        seats=selected_seats,
        totalPrice=total_price
    )
