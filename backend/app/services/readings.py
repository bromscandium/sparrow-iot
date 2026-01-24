from datetime import datetime
from fastapi import HTTPException
from app.models import Sensor, SensorReading, User
from app.schemas.readings import ReadingRead
from app.services import sensors as sensor_service
from app.services import devices as device_service


def _to_reading_read(reading: SensorReading) -> ReadingRead:
    return ReadingRead(
        id=reading.id,
        value=reading.value,
        timestamp=reading.timestamp,
        raw_payload=reading.raw_payload,
    )


async def get_history(
    sensor: Sensor,
    start: datetime | None = None,
    end: datetime | None = None,
    limit: int = 100,
) -> list[SensorReading]:
    query = SensorReading.filter(sensor=sensor).order_by("-timestamp")

    if start:
        query = query.filter(timestamp__gte=start)
    if end:
        query = query.filter(timestamp__lte=end)

    return await query.limit(limit)


async def create(
    sensor: Sensor,
    value: float,
    raw_payload: str | None = None,
) -> SensorReading:
    reading = await SensorReading.create(
        sensor=sensor,
        value=value,
        raw_payload=raw_payload,
    )
    return reading


async def get_history_for_user(
    sensor_id: int,
    current_user: User,
    start: datetime | None = None,
    end: datetime | None = None,
    limit: int = 100,
) -> list[ReadingRead]:
    sensor = await sensor_service.get_by_id(sensor_id)
    if not sensor:
        raise HTTPException(status_code=404, detail="Sensor not found")

    device = await device_service.get_by_id(sensor.device_id, current_user)
    if not device:
        raise HTTPException(status_code=403, detail="Access denied")

    readings = await get_history(sensor, start, end, limit)
    return [_to_reading_read(r) for r in readings]
