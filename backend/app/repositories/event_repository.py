
from datetime import date as Date

from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload
#	ساخت دستور دریافت اطلاعات
from app.models.event import (
    EventModel,
    EventSessionModel,
    SessionSeatModel
)

#تعریف تابع دریافت رویدادها
def list_events(
    db: Session,
    q: str = "",
    category: str = "",
    city: str = "",
    date: Date | None = None
) -> list[EventModel]:

    statement = select(EventModel).options(
        selectinload(EventModel.sessions)
    )

    query = q.strip()

    if query:
        statement = statement.where(
            EventModel.title.icontains(
                query,
                autoescape=True
            )
        )

    if category:
        statement = statement.where(
            EventModel.category == category
        )

    if city:
        statement = statement.where(
            EventModel.city == city
        )

    if date is not None:
        statement = statement.where(
            EventModel.sessions.any(
                EventSessionModel.date == date
            )
        )

    statement = statement.order_by(EventModel.id)

    return list(
        db.scalars(statement).all()
    )


def find_event(
    db: Session,
    slug: str
) -> EventModel | None:

    statement = (
        select(EventModel)
        .options(
            selectinload(EventModel.sessions)
        )
        .where(EventModel.slug == slug)
    )

    return db.scalars(statement).one_or_none()


def find_session(
    db: Session,
    session_id: str
) -> EventSessionModel | None:

    statement = (
        select(EventSessionModel)
        .options(
            selectinload(
                EventSessionModel.event
            ).selectinload(
                EventModel.sessions
            )
        )
        .where(
            EventSessionModel.id == session_id
        )
    )

    return db.scalars(statement).one_or_none()


def list_seats(
    db: Session,
    session_id: str,
    seat_codes: set[str] | None = None
) -> list[SessionSeatModel]:

    statement = select(SessionSeatModel).where(
        SessionSeatModel.session_id == session_id
    )

    if seat_codes is not None:
        statement = statement.where(
            SessionSeatModel.seat_code.in_(seat_codes)
        )

    statement = statement.order_by(
        SessionSeatModel.row,
        SessionSeatModel.number
    )

    return list(
        db.scalars(statement).all()
    )
