
from pathlib import Path

from sqlalchemy import create_engine, event
from sqlalchemy.engine import URL
from sqlalchemy.orm import DeclarativeBase, sessionmaker


DB_PATH = Path(__file__).resolve().parents[1] / "pulse.db"


engine = create_engine(
    URL.create(
        "sqlite",
        database=str(DB_PATH)
    ),
    connect_args={
        "check_same_thread": False
    }
)


@event.listens_for(engine, "connect")
def enable_foreign_keys(
    dbapi_connection,
    connection_record
):
    previous = dbapi_connection.autocommit
    dbapi_connection.autocommit = True

    cursor = dbapi_connection.cursor()

    try:
        cursor.execute("PRAGMA foreign_keys=ON")

    finally:
        cursor.close()
        dbapi_connection.autocommit = previous


class Base(DeclarativeBase):
    pass


SessionLocal = sessionmaker(
    bind=engine,
    expire_on_commit=False
)


def get_db():
    with SessionLocal() as db:
        yield db
