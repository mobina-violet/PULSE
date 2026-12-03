
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Request

from fastapi.security import (
    HTTPBearer,
    HTTPAuthorizationCredentials
)

from sqlalchemy.orm import Session

from app.database import get_db, SessionLocal
from app.models.account import UserModel

from app.schemas.auth import (
    PhoneRequest,
    OtpRequest,
    OtpResponse,
    TokenResponse,
    UserResponse
)

from app.services.auth_service import (
    generate_otp,
    verify_otp,
    get_or_create_user,
    create_access_token,
    decode_access_token,
    OTP_LIFETIME,
    TOKEN_LIFETIME
)


router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Authentication"]
)

security = HTTPBearer(auto_error=False)

DatabaseSession = Annotated[Session, Depends(get_db)]


def require_local_request(request: Request):
    if request.client is None or request.client.host not in (
        "127.0.0.1",
        "::1"
    ):
        raise HTTPException(
            status_code=403,
            detail="Local demo access only"
        )


@router.post("/request-otp", response_model=OtpResponse)
def request_otp(payload: PhoneRequest, request: Request):
    require_local_request(request)

    challenge_id = generate_otp(payload.phone)

    return OtpResponse(
        challengeId=challenge_id,
        expiresIn=OTP_LIFETIME
    )


@router.post("/verify-otp", response_model=TokenResponse)
def confirm_otp(
    payload: OtpRequest,
    request: Request,
    db: DatabaseSession
):
    require_local_request(request)

    verify_otp(
        payload.phone,
        payload.challengeId,
        payload.otp
    )

    user = get_or_create_user(db, payload.phone)

    token = create_access_token(user.id)

    return TokenResponse(
        accessToken=token,
        expiresIn=TOKEN_LIFETIME,
        user=UserResponse.model_validate(user)
    )


def get_current_user(
    credentials: Annotated[
        HTTPAuthorizationCredentials | None,
        Depends(security)
    ]
):
    if credentials is None:
        raise HTTPException(
            status_code=401,
            detail="Authentication required",
            headers={"WWW-Authenticate": "Bearer"}
        )

    user_id = decode_access_token(
        credentials.credentials
    )

    with SessionLocal() as db:
        user = db.get(UserModel, user_id)

        if user is None:
            raise HTTPException(
                status_code=401,
                detail="User not found"
            )

        return UserResponse.model_validate(user)


@router.get("/me", response_model=UserResponse)
def get_profile(
    user: Annotated[UserResponse, Depends(get_current_user)]
):
    return user
