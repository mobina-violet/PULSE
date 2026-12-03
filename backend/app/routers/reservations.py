
from typing import Annotated

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db

from app.schemas.booking import (
    BookingCreateRequest,
    BookingCreateResponse
)

from app.services.reservation_service import create_booking


router = APIRouter(
    prefix="/api/v1",
    tags=["Reservations"]
)


DatabaseSession = Annotated[
    Session,
    Depends(get_db)
]


@router.post(
    "/bookings/demo",
    response_model=BookingCreateResponse,
    status_code=201
)
def reserve_seats(
    payload: BookingCreateRequest,
    db: DatabaseSession
):

    return create_booking(
        db=db,
        payload=payload
    )
