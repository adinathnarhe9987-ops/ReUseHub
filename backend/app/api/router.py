from fastapi import APIRouter

from app.api.routes import auth, donations, donation_requests, health

api_router = APIRouter()

api_router.include_router(health.router)
api_router.include_router(auth.router, prefix="/auth")
api_router.include_router(donations.router, prefix="/donations")
api_router.include_router(
    donation_requests.router,
    prefix="/donation-requests",
)