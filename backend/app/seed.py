
from sqlalchemy import select, func

from app.database import (
    Base,
    engine,
    SessionLocal
)

from app.models.event import (
    EventModel,
    EventSessionModel,
    SessionSeatModel
)

from app.data.events_data import EVENTS

from app.services.booking_service import generate_seats


def seed_database():

    Base.metadata.create_all(bind=engine)

    with SessionLocal.begin() as db:

        for item in EVENTS:

            if db.get(EventModel, item.id) is not None:
                continue

            event = EventModel(
                **item.model_dump(
                    exclude={"sessions"}
                )
            )

            for session_item in item.sessions:

                session = EventSessionModel(
                    **session_item.model_dump()
                )

                for seat in generate_seats(
                    item.price,
                    session_item.id
                ):

                    session.seats.append(
                        SessionSeatModel(
                            seat_code=seat.id,

                            **seat.model_dump(
                                exclude={"id"}
                            )
                        )
                    )

                event.sessions.append(session)

            db.add(event)

    with SessionLocal() as db:

        for model in (
            EventModel,
            EventSessionModel,
            SessionSeatModel
        ):

            count = db.scalar(
                select(func.count()).select_from(model)
            )

            print(
                f"{model.__tablename__}: {count}"
            )


if __name__ == "__main__":
    seed_database()
