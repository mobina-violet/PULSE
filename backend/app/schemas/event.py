
from datetime import date as Date
from typing import Literal

from pydantic import BaseModel, Field


MAX_SEATS = 6


class EventSession(BaseModel):
    id: str
    date: Date
    time: str
    available: bool


class Event(BaseModel):
    id: int
    slug: str
    title: str
    category: str
    city: str
    date: Date
    price: int = Field(ge=0)
    image: str

    description: str
    venue: str
    duration: int
    sessions: list[EventSession]


class Seat(BaseModel):
    id: str
    row: str
    number: int

    tier: Literal[
        "vip",
        "premium",
        "standard"
    ]

    price: int = Field(ge=0)

    status: Literal[
        "available",
        "reserved"
    ]


class SessionDetails(BaseModel):
    event: Event
    session: EventSession


class BookingQuoteRequest(BaseModel):
    sessionId: str

    seats: list[str] = Field(
        min_length=1,
        max_length=MAX_SEATS
    )


class BookingQuoteResponse(BaseModel):
    sessionId: str
    seats: list[Seat]
    totalPrice: int
