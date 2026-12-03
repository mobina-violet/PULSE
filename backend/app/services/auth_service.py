
import os
import secrets
import hmac
import time

from threading import Lock
from datetime import datetime, timedelta, timezone

import jwt

from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.dialects.sqlite import insert
from sqlalchemy.orm import Session

from app.models.account import UserModel


DEMO_PHONE = "09000000000"

OTP_LIFETIME = 120
OTP_COOLDOWN = 30
MAX_ATTEMPTS = 5
TOKEN_LIFETIME = 1800

ISSUER = "pulse-api"
AUDIENCE = "pulse-web"

otp_lock = Lock()
otp_store = {}


def get_secret():
    secret = os.getenv("PULSE_JWT_SECRET", "")

    if len(secret) < 32:
        raise HTTPException(
            status_code=503,
            detail="JWT secret is not configured"
        )

    return secret


def require_demo_mode():
    if os.getenv("PULSE_ENABLE_DEMO_AUTH") != "1":
        raise HTTPException(
            status_code=404,
            detail="Demo authentication is disabled"
        )


def generate_otp(phone: str):
    require_demo_mode()
    get_secret()

    now = time.monotonic()

    with otp_lock:
        previous = otp_store.get(phone)

        if previous and now < previous["retry_at"]:
            raise HTTPException(
                status_code=429,
                detail="Please wait before requesting another code"
            )

        code = f"{secrets.randbelow(1000000):06d}"
        challenge_id = secrets.token_urlsafe(24)

        otp_store[phone] = {
            "code": code,
            "challenge_id": challenge_id,
            "expires_at": now + OTP_LIFETIME,
            "retry_at": now + OTP_COOLDOWN,
            "attempts": 0
        }

    # Local development only — no real SMS
    print(f"[PULSE DEMO OTP] {code}", flush=True)

    return challenge_id


def verify_otp(phone: str, challenge_id: str, code: str):
    require_demo_mode()
    get_secret()

    with otp_lock:
        record = otp_store.get(phone)

        if (
            record is None
            or record["challenge_id"] != challenge_id
            or time.monotonic() >= record["expires_at"]
            or record["attempts"] >= MAX_ATTEMPTS
        ):
            raise HTTPException(
                status_code=400,
                detail="Invalid or expired OTP"
            )

        record["attempts"] += 1

        if not hmac.compare_digest(record["code"], code):
            raise HTTPException(
                status_code=400,
                detail="Invalid or expired OTP"
            )

        # A successful code cannot be reused
        record["attempts"] = MAX_ATTEMPTS
        record["expires_at"] = 0


def get_or_create_user(db: Session, phone: str):
    statement = insert(UserModel).values(
        phone=phone,
        name="کاربر پالس"
    ).on_conflict_do_nothing(
        index_elements=["phone"]
    )

    db.execute(statement)
    db.commit()

    user = db.scalar(
        select(UserModel).where(
            UserModel.phone == phone
        )
    )

    if user is None:
        raise HTTPException(
            status_code=500,
            detail="Unable to load user"
        )

    return user


def create_access_token(user_id: int):
    now = datetime.now(timezone.utc)

    payload = {
        "sub": str(user_id),
        "iat": now,
        "exp": now + timedelta(seconds=TOKEN_LIFETIME),
        "iss": ISSUER,
        "aud": AUDIENCE
    }

    return jwt.encode(
        payload,
        get_secret(),
        algorithm="HS256"
    )


def decode_access_token(token: str):
    secret = get_secret()

    try:
        payload = jwt.decode(
            token,
            secret,
            algorithms=["HS256"],
            issuer=ISSUER,
            audience=AUDIENCE,
            options={
                "require": ["sub", "exp", "iat", "iss", "aud"]
            }
        )

        return int(payload["sub"])

    except (jwt.InvalidTokenError, ValueError, TypeError):
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired access token",
            headers={"WWW-Authenticate": "Bearer"}
        )
