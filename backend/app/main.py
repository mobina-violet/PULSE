
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.events import router as events_router
from app.routers.bookings import router as bookings_router
from app.routers.reservations import router as reservations_router
from app.routers.auth import router as auth_router
from app.routers.account import router as account_router


app = FastAPI(
    title="PULSE API",
    description="Backend API for PULSE",
    version="1.0.0"
)


origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000"
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"]
)


app.include_router(events_router)
app.include_router(bookings_router)
app.include_router(auth_router)
app.include_router(reservations_router)
app.include_router(account_router)


@app.get("/")
def root():

    return {
        "message": "Welcome to PULSE API",
        "status": "online"
    }


@app.get("/health")
def health_check():

    return {
        "status": "healthy"
    }
