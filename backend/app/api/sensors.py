from fastapi import APIRouter, Query, HTTPException
from fastapi.responses import JSONResponse
from datetime import datetime
from typing import Optional
from app.models.models import Device, Sensor, SensorReading

router = APIRouter(prefix="/api/devices")

@router.get("/{device_id}/sensors/{sensor_name}/history")
async def get_sensor_history(
    device_id: int,
    sensor_name: str,
    start: Optional[datetime] = Query(None, description="Start datetime for filtering"),
    end: Optional[datetime] = Query(None, description="End datetime for filtering"),
    limit: int = Query(100, description="Max number of readings to return")
):
    """
    Get historical sensor readings for a specific sensor of a device.
    Optional `start` and `end` query parameters filter the range.
    """
    device = await Device.get_or_none(id=device_id).prefetch_related("sensors")
    if not device:
        raise HTTPException(status_code=404, detail=f"Device {device_id} not found")

    sensor = await Sensor.get_or_none(device=device, name=sensor_name)
    if not sensor:
        raise HTTPException(status_code=404, detail=f"Sensor {sensor_name} not found for device {device_id}")

    # Build query
    query = SensorReading.filter(sensor=sensor).order_by("-created_at")
    if start:
        query = query.filter(created_at__gte=start)
    if end:
        query = query.filter(created_at__lte=end)

    readings = await query.limit(limit)

    result = [
        {
            "value": r.value,
            "raw_payload": r.raw_payload,
            "created_at": r.created_at.isoformat()
        }
        for r in readings
    ]

    return JSONResponse(content=result)
