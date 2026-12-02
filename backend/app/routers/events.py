#FastAPI برای مدیریت این معماری، کلاس APIRouter را در اختیارمان قرار می‌دهد.
from datetime import date as Date

from fastapi import APIRouter, HTTPException

from app.data.events_data import EVENTS, find_event
from app.schemas.event import Event


router = APIRouter(
    prefix="/api/v1",
    tags=["Events"]
)


@router.get(
    "/events",
    response_model=list[Event]
)
def get_events(
    q: str = "",
    category: str = "",
    city: str = "",
    date: Date | None = None
):
    results = []

    query = q.strip().casefold()

    for event in EVENTS:

        if query and query not in event.title.casefold():
            continue

        if category and event.category != category:
            continue

        if city and event.city != city:
            continue

        if date is not None:

            matches_date = any(
                session.date == date
                for session in event.sessions
            )

            if not matches_date:
                continue

        results.append(event)

    return results


@router.get(
    "/events/{slug}",
    response_model=Event
)
def get_event(slug: str):

    event = find_event(slug)

    if event is None:
        raise HTTPException(
            status_code=404,
            detail="Event not found"
        )

    return event
