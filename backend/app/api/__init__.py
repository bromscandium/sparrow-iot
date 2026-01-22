from app.api.auth import router as auth_router
from app.api.users import router as users_router
from app.api.devices import router as devices_router
from app.api.sensors import router as sensors_router
from app.api.readings import router as readings_router
from app.api.notifications import router as notifications_router

__all__ = [
    "auth_router",
    "users_router",
    "devices_router",
    "sensors_router",
    "readings_router",
    "notifications_router",
]
