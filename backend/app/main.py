# app/main.py
import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI

from tortoise.contrib.fastapi import register_tortoise

from app.api import sensors, auth, notifications
from app.config import (
    POSTGRES_USER, POSTGRES_PASSWORD,
    POSTGRES_DB, POSTGRES_HOST, POSTGRES_PORT
)
from app.logger import logger

from app.mqtt.client import mqtt_runtime_loop
from app.state import mqtt_task
from app.ws.router import router as ws_router
from app.api.devices import router as devices_router
import asyncio
import asyncpg
import os

async def wait_postgres(max_retries=10):
    for i in range(max_retries):
        logger.log(POSTGRES_USER)
        logger.log(POSTGRES_PASSWORD)
        logger.log(POSTGRES_DB)
        try:
            conn = await asyncpg.connect(
                host=POSTGRES_HOST,
                port=POSTGRES_PORT,
                user=POSTGRES_USER,
                password=POSTGRES_PASSWORD,
                database=POSTGRES_DB,
            )
            await conn.close()
            return True
        except Exception:
            print(f"Postgres not ready, retry {i+1}/{max_retries}...")
            await asyncio.sleep(2)
    raise Exception("Postgres not available")

@asynccontextmanager
async def lifespan(app: FastAPI):
    global mqtt_task
    mqtt_task = asyncio.create_task(mqtt_runtime_loop())
    print("MQTT started")
    yield
    mqtt_task.cancel()
    print("MQTT stopped")

app = FastAPI(title="IoT Platform", lifespan=lifespan)

# Routers
app.include_router(ws_router)
app.include_router(devices_router)
app.include_router(sensors.router)
app.include_router(notifications.router)
app.include_router(auth.router)

# Database
DATABASE_URL = (
    f"postgres://{POSTGRES_USER}:{POSTGRES_PASSWORD}"
    f"@{POSTGRES_HOST}:{POSTGRES_PORT}/{POSTGRES_DB}"
)

register_tortoise(
    app,
    db_url=DATABASE_URL,
    modules={"models": ["app.models.models"]},
    generate_schemas=True,
    add_exception_handlers=True,
)



"""
{
"ok": bool,
"device": {
    "id": int,
    "sensors": [{
        "name": str,
        "value": str
    },
    {
        "name": str,
        "value": str}
    ]
    }
}
"""