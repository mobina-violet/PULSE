
from typing import Annotated

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.routers.auth import get_current_user

from app.schemas.auth import UserResponse

from app.schemas.account import (
    ProfileUpdateRequest,
    FavoriteResponse,
    FavoriteUpdateRequest,
    FavoriteStateResponse
)

from app.services.account_service import (
    update_profile,
    get_user_favorites,
    set_favorite
)


router = APIRouter(
    prefix="/api/v1/account",
    tags=["Account"]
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
    "/profile",
    response_model=UserResponse
)
def update_user_profile(
    payload: ProfileUpdateRequest,
    db: DatabaseSession,
    user: CurrentUser
):

    return update_profile(
        db=db,
        user_id=user.id,
        name=payload.name
    )


@router.get(
    "/favorites",
    response_model=list[FavoriteResponse]
)
def list_favorites(
    db: DatabaseSession,
    user: CurrentUser
):

    return get_user_favorites(
        db=db,
        user_id=user.id
    )


@router.post(
    "/favorites/{slug}",
    response_model=FavoriteStateResponse
)
def update_favorite(
    slug: str,
    payload: FavoriteUpdateRequest,
    db: DatabaseSession,
    user: CurrentUser
):

    return set_favorite(
        db=db,
        user_id=user.id,
        slug=slug,
        is_favorite=payload.isFavorite
    )
