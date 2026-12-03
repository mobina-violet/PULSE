from datetime import date as Date
from typing import Literal

from pydantic import BaseModel

from app.schemas.event import BookingQuoteRequest


class BookingCreateRequest(BookingQuoteRequest):
    pass


class BookingCreateResponse(BaseModel):
    bookingId: int
    sessionId: str
    seats: list[str]
    totalPrice: int

    status: Literal["confirmed"]
    paymentStatus: Literal["succeeded"]
    paymentMode: Literal["simulation"]


class BookingReadResponse(BookingCreateResponse):
    eventTitle: str
    venue: str
    date: Date
    time: str