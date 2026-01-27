import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from tortoise.contrib.fastapi import register_tortoise
from app.utils.rate_limit import limiter

from app.api import (
    auth_router,
    users_router,
    devices_router,
    sensors_router,
    readings_router,
    notifications_router,
)
from app.config import settings

from app.mqtt.client import mqtt_runtime_loop
from app.state import mqtt_task
from app.websockets.router import router as ws_router
from app.tasks import start_offline_checker, stop_offline_checker
import psycopg


async def wait_postgres(max_retries=10):
    conninfo = f"host={settings.POSTGRES_HOST} port={settings.POSTGRES_PORT} user={settings.POSTGRES_USER} password={settings.POSTGRES_PASSWORD} dbname={settings.POSTGRES_DB}"
    for i in range(max_retries):
        try:
            async with await psycopg.AsyncConnection.connect(conninfo) as conn:
                pass
            return True
        except Exception:
            await asyncio.sleep(2)
    raise Exception("Postgres not available")


@asynccontextmanager
async def lifespan(app: FastAPI):
    global mqtt_task
    mqtt_task = asyncio.create_task(mqtt_runtime_loop())
    await start_offline_checker()
    yield
    mqtt_task.cancel()
    await stop_offline_checker()


app = FastAPI(title="Sparrow IoT Backend", lifespan=lifespan, redirect_slashes=False)

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ws_router)

app.include_router(auth_router)
app.include_router(users_router)
app.include_router(devices_router)
app.include_router(sensors_router)
app.include_router(readings_router)
app.include_router(notifications_router)

DATABASE_URL = (
    f"psycopg://{settings.POSTGRES_USER}:{settings.POSTGRES_PASSWORD}"
    f"@{settings.POSTGRES_HOST}:{settings.POSTGRES_PORT}/{settings.POSTGRES_DB}"
)

register_tortoise(
    app,
    db_url=DATABASE_URL,
    modules={"models": ["app.models"]},
    generate_schemas=True,
    add_exception_handlers=True,
)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "app.main:app",
        host=settings.BACKEND_HOST,
        port=settings.BACKEND_PORT,
        reload=True
    )
