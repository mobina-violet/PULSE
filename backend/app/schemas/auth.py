
from typing import Literal

from pydantic import BaseModel, Field, ConfigDict


class PhoneRequest(BaseModel):
    phone: Literal["09000000000"]


class OtpRequest(PhoneRequest):
    challengeId: str = Field(min_length=1, max_length=100)
    otp: str = Field(pattern=r"^[0-9]{6}$")


class OtpResponse(BaseModel):
    challengeId: str
    expiresIn: int


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    phone: str
    name: str | None


class TokenResponse(BaseModel):
    accessToken: str
    tokenType: Literal["bearer"] = "bearer"
    expiresIn: int
    user: UserResponse
