
from sqlalchemy import inspect

from app.database import Base, engine

from app.models import event
from app.models import account
from app.models import booking


def init_database():

    Base.metadata.create_all(
        bind=engine
    )

    inspector = inspect(engine)

    tables = inspector.get_table_names()

    print("PULSE database initialized.")
    print("---------------------------")

    for table in sorted(tables):
        print(f"Table: {table}")

    print("---------------------------")

    print(f"Total tables: {len(tables)}")


if __name__ == "__main__":
    init_database()
