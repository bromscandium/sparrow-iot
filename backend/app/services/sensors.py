from fastapi import HTTPException
from app.models import Sensor, Device, User
from app.schemas.sensors import SensorCreate, SensorUpdate, SensorRead
from app.schemas.common import DeletedResponse
from app.services import devices as device_service


def _to_sensor_read(sensor: Sensor) -> SensorRead:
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


async def get_by_id(sensor_id: int) -> Sensor | None:
    return await Sensor.get_or_none(id=sensor_id)


async def get_by_device(device: Device) -> list[Sensor]:
    return await Sensor.filter(device=device)


async def get_by_name_and_device(name: str, device: Device) -> Sensor | None:
    return await Sensor.get_or_none(name=name, device=device)


async def create(data: SensorCreate, device: Device) -> Sensor:
    sensor = await Sensor.create(
        name=data.name,
        device=device,
        type=data.type,
        unit=data.unit,
        min_value=data.min_value,
        max_value=data.max_value,
    )
    return sensor


async def update(sensor_id: int, data: SensorUpdate) -> Sensor | None:
    sensor = await Sensor.get_or_none(id=sensor_id)
    if not sensor:
        return None

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(sensor, field, value)

    await sensor.save()
    return sensor


async def delete(sensor_id: int) -> bool:
    sensor = await Sensor.get_or_none(id=sensor_id)
    if not sensor:
        return False
    await sensor.delete()
    return True


async def _verify_device_ownership(device_id: int, current_user: User) -> Device:
    device = await device_service.get_by_id(device_id, current_user)
    if not device:
        raise HTTPException(status_code=403, detail="Access denied")
    return device


async def _verify_sensor_ownership(sensor_id: int, current_user: User) -> Sensor:
    sensor = await get_by_id(sensor_id)
    if not sensor:
        raise HTTPException(status_code=404, detail="Sensor not found")

    device = await device_service.get_by_id(sensor.device_id, current_user)
    if not device:
        raise HTTPException(status_code=403, detail="Access denied")

    return sensor


async def list_for_device(device_id: int, current_user: User) -> list[SensorRead]:
    device = await device_service.get_by_id(device_id, current_user)
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")

    sensors = await get_by_device(device)
    return [_to_sensor_read(s) for s in sensors]


async def get_for_user(sensor_id: int, current_user: User) -> SensorRead:
    sensor = await _verify_sensor_ownership(sensor_id, current_user)
    return _to_sensor_read(sensor)


async def create_for_device(
    device_id: int,
    data: SensorCreate,
    current_user: User,
) -> SensorRead:
    device = await device_service.get_by_id(device_id, current_user)
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")

    sensor = await create(data, device)
    return _to_sensor_read(sensor)


async def update_for_user(
    sensor_id: int,
    data: SensorUpdate,
    current_user: User,
) -> SensorRead:
    await _verify_sensor_ownership(sensor_id, current_user)

    sensor = await update(sensor_id, data)
    return _to_sensor_read(sensor)


async def delete_for_user(sensor_id: int, current_user: User) -> DeletedResponse:
    await _verify_sensor_ownership(sensor_id, current_user)

    deleted = await delete(sensor_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Sensor not found")

    return DeletedResponse()
