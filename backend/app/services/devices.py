import json
import ssl
from aiomqtt import Client
from fastapi import HTTPException
from app.models import Device, User
from app.schemas.devices import DeviceCreate, DeviceUpdate, DeviceRead, SensorRead
from app.schemas.common import DeletedResponse, ControlResponse
from app.config import settings


def _to_sensor_read(sensor) -> SensorRead:
    return SensorRead(
        id=sensor.id,
        name=sensor.name,
        type=sensor.type,
        unit=sensor.unit,
        current_value=sensor.current_value,
        status=sensor.status,
        min_value=sensor.min_value,
        max_value=sensor.max_value,
        enabled=sensor.enabled,
        last_updated=sensor.last_updated,
    )


def _to_device_read(device: Device) -> DeviceRead:
    sensors_data = [_to_sensor_read(s) for s in device.sensors]
    return DeviceRead(
        id=device.id,
        name=device.name,
        location=device.location,
        is_online=device.is_online,
        offline_timeout=device.offline_timeout,
        last_seen=device.last_seen,
        created_at=device.created_at,
        alerts_enabled=device.alerts_enabled,
        email_notifications=device.email_notifications,
        sensors=sensors_data,
    )


def _is_admin(user: User) -> bool:
    return user.role == "admin"


async def get_by_id(device_id: int, user: User) -> Device | None:
    if _is_admin(user):
        return await Device.get_or_none(id=device_id).prefetch_related("sensors")
    return await Device.get_or_none(id=device_id, owner=user).prefetch_related("sensors")


async def get_all(user: User) -> list[Device]:
    if _is_admin(user):
        return await Device.all().prefetch_related("sensors")
    return await Device.filter(owner=user).prefetch_related("sensors")


async def create(data: DeviceCreate, owner: User) -> Device:
    existing = await Device.get_or_none(id=data.id).prefetch_related("owner")

    if not existing:
        raise HTTPException(status_code=404, detail="Device not found. Make sure the device is powered on and connected.")

    # Check if already claimed by another user
    if existing.owner.email != "system@local":
        raise HTTPException(status_code=400, detail="Device already claimed by another user")

    # Claim the device - transfer ownership from system to user
    existing.owner = owner
    existing.name = data.name
    existing.location = data.location
    await existing.save()
    return existing


async def update(device_id: int, data: DeviceUpdate, user: User) -> Device | None:
    device = await get_by_id(device_id, user)
    if not device:
        return None

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(device, field, value)

    await device.save()
    return device


async def delete(device_id: int, user: User) -> bool:
    device = await get_by_id(device_id, user)
    if not device:
        return False
    await device.delete()
    return True


async def list_all(user: User) -> list[DeviceRead]:
    devices = await get_all(user)
    return [_to_device_read(d) for d in devices]


async def get_by_id_for_user(device_id: int, user: User) -> DeviceRead:
    device = await get_by_id(device_id, user)
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")
    return _to_device_read(device)


async def create_for_user(data: DeviceCreate, user: User) -> DeviceRead:
    device = await create(data, user)
    device = await get_by_id(device.id, user)
    return _to_device_read(device)


async def update_for_user(device_id: int, data: DeviceUpdate, user: User) -> DeviceRead:
    device = await update(device_id, data, user)
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")

    device = await get_by_id(device_id, user)
    return _to_device_read(device)


async def delete_for_user(device_id: int, user: User) -> DeletedResponse:
    deleted = await delete(device_id, user)
    if not deleted:
        raise HTTPException(status_code=404, detail="Device not found")
    return DeletedResponse()


async def control_actuator(
    device_id: int,
    actuator: str,
    payload: dict,
    user: User,
) -> ControlResponse:
    device = await get_by_id(device_id, user)
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")

    topic = f"{settings.MQTT_TOPIC_PREFIX}/{device_id}/control/{actuator}"
    message = json.dumps(payload)

    try:
        ssl_ctx = ssl.create_default_context()
        async with Client(
            hostname=settings.HIVEMQ_BROKER,
            port=settings.HIVEMQ_PORT,
            username=settings.HIVEMQ_USER,
            password=settings.HIVEMQ_PASSWORD,
            tls_context=ssl_ctx,
        ) as client:
            await client.publish(topic, message.encode())
    except Exception as e:
        raise HTTPException(status_code=503, detail=f"MQTT error: {str(e)}")

    return ControlResponse(topic=topic, payload=payload)
