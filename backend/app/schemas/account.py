
from pydantic import (
    BaseModel,
    Field,
    ConfigDict,
    StrictBool
)


class ProfileUpdateRequest(BaseModel):

    model_config = ConfigDict(
        str_strip_whitespace=True
    )

    name: str = Field(
        min_length=1,
        max_length=40
    )


class FavoriteResponse(BaseModel):

    model_config = ConfigDict(
        from_attributes=True
    )

    id: int
    slug: str
    title: str


class FavoriteUpdateRequest(BaseModel):

    isFavorite: StrictBool


class FavoriteStateResponse(BaseModel):

    slug: str
    isFavorite: bool
