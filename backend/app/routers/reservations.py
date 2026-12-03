
import os

from typing import Annotated

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Request
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.routers.auth import (
    get_current_user,
    require_local_request
)

from app.schemas.auth import UserResponse

from app.schemas.booking import (
    BookingCreateRequest,
    BookingCreateResponse,
    BookingReadResponse
)

from app.services.reservation_service import (
    create_booking,
    get_user_bookings
)


router = APIRouter(
    prefix="/api/v1",
    tags=["Reservations"]
)


DatabaseSession = Annotated[
    Session,
    Depends(get_db)
]


CurrentUser = Annotated[
    UserResponse,
    Depends(get_current_user)
]


@router.post(
    "/bookings",
    response_model=BookingCreateResponse,
    status_code=201
)
def reserve_seats(
    payload: BookingCreateRequest,
    request: Request,
    db: DatabaseSession,
    user: CurrentUser
):

    require_local_request(request)

    if os.getenv("PULSE_ENABLE_DEMO_BOOKING") != "1":
        raise HTTPException(
            status_code=403,
            detail="Demo booking is disabled"
        )

    return create_booking(
        db=db,
        payload=payload,
        user_id=user.id
    )


@router.get(
    "/bookings",
    response_model=list[BookingReadResponse]
)
def list_bookings(
    db: DatabaseSession,
    user: CurrentUser
):

    return get_user_bookings(
        db=db,
        user_id=user.id
    )


@router.get(
    "/bookings/{booking_id}",
    response_model=BookingReadResponse
)
def get_booking(
    booking_id: int,
    db: DatabaseSession,
    user: CurrentUser
):

    bookings = get_user_bookings(
        db=db,
        user_id=user.id,
        booking_id=booking_id
    )

    if not bookings:
        raise HTTPException(
            status_code=404,
            detail="Booking not found"
        )

    return bookings[0]
