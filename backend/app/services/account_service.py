
from fastapi import HTTPException

from sqlalchemy import select, delete
from sqlalchemy.dialects.sqlite import insert
from sqlalchemy.orm import Session

from app.models.account import (
    UserModel,
    FavoriteModel
)

from app.models.event import EventModel

from app.schemas.auth import UserResponse

from app.schemas.account import (
    FavoriteResponse,
    FavoriteStateResponse
)


# Update User Profile
def update_profile(
    db: Session,
    user_id: int,
    name: str
) -> UserResponse:

    with db.begin():

        user = db.get(
            UserModel,
            user_id
        )

        if user is None:
            raise HTTPException(
                status_code=404,
                detail="User not found"
            )

        user.name = name

        db.flush()

        response = UserResponse.model_validate(
            user
        )

    return response


# Get User Favorites
def get_user_favorites(
    db: Session,
    user_id: int
) -> list[FavoriteResponse]:

    statement = (
        select(EventModel)
        .join(
            FavoriteModel,
            FavoriteModel.event_id == EventModel.id
        )
        .where(
            FavoriteModel.user_id == user_id
        )
        .order_by(
            FavoriteModel.created_at.desc(),
            EventModel.id.desc()
        )
    )

    events = db.scalars(statement).all()

    return [
        FavoriteResponse.model_validate(event)
        for event in events
    ]


# Set Favorite State
def set_favorite(
    db: Session,
    user_id: int,
    slug: str,
    is_favorite: bool
) -> FavoriteStateResponse:

    with db.begin():

        event_id = db.scalar(
            select(EventModel.id)
            .where(
                EventModel.slug == slug
            )
        )

        if event_id is None:
            raise HTTPException(
                status_code=404,
                detail="Event not found"
            )

        if is_favorite:

            statement = (
                insert(FavoriteModel)
                .values(
                    user_id=user_id,
                    event_id=event_id
                )
                .on_conflict_do_nothing(
                    index_elements=[
                        "user_id",
                        "event_id"
                    ]
                )
            )

        else:

            statement = (
                delete(FavoriteModel)
                .where(
                    FavoriteModel.user_id == user_id,
                    FavoriteModel.event_id == event_id
                )
            )

        db.execute(statement)

    return FavoriteStateResponse(
        slug=slug,
        isFavorite=is_favorite
    )
