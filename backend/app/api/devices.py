from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse

from app.logger import logger
from app.models.models import Device, Sensor
from app.config import TOPIC_PREFIX, BROKER, PORT, USER, PASSWORD
from aiomqtt import Client
import ssl
import json

router = APIRouter(prefix="/api/devices")


@router.get("")
async def list_devices():
    """
    List all devices with their sensors and last readings
    """
    devices = await Device.all().prefetch_related("sensors")
    logger.info("Listing devices: %s", devices)
    result = []
    for device in devices:
        sensors_data = [
            {
                "name": sensor.name,
                "last_value": sensor.last_value,
                "last_updated": sensor.last_updated.isoformat() if sensor.last_updated else None,
                "threshold_min": sensor.threshold_min,
                "threshold_max": sensor.threshold_max
            }
            for sensor in device.sensors
        ]
        result.append({
            "id": device.id,
            "name": device.name,
            "sensors": sensors_data
        })
    return JSONResponse(content=result)


@router.get("/{device_id}")
async def get_device(device_id: int):
    """
    Get a single device and its sensors
    """
    device = await Device.get_or_none(id=device_id).prefetch_related("sensors")
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")

    sensors_data = [
        {
            "name": sensor.name,
            "last_value": sensor.last_value,
            "last_updated": sensor.last_updated.isoformat() if sensor.last_updated else None,
            "threshold_min": sensor.threshold_min,
            "threshold_max": sensor.threshold_max
        }
        for sensor in device.sensors
    ]
    return JSONResponse(content={
        "id": device.id,
        "name": device.name,
        "sensors": sensors_data
    })


@router.post("/{device_id}/control/{actuator}")
async def control(device_id: int, actuator: str, payload: dict):
    """
    Publish a control message to a device actuator via MQTT
    """
    topic = f"{TOPIC_PREFIX}/{device_id}/control/{actuator}"
    message = json.dumps(payload)
    ssl_ctx = ssl.create_default_context()

    async with Client(
        hostname=BROKER,
        port=PORT,
        username=USER,
        password=PASSWORD,
        tls_context=ssl_ctx
    ) as client:
        await client.publish(topic, message.encode())

    return {"status": "sent", "topic": topic, "payload": payload}
