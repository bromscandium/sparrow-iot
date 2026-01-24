from fastapi import APIRouter, Depends
from app.models import User
from app.schemas.sensors import SensorCreate, SensorUpdate, SensorRead
from app.schemas.common import DeletedResponse
from app.dependencies.auth import get_current_user
from app.services import sensors as sensor_service

router = APIRouter(prefix="/sensors", tags=["Sensors"])


@router.get("/device/{device_id}", response_model=list[SensorRead])
async def list_sensors_for_device(
    device_id: int,
    current_user: User = Depends(get_current_user),
):
    return await sensor_service.list_for_device(device_id, current_user)


@router.get("/{sensor_id}", response_model=SensorRead)
async def get_sensor(
    sensor_id: int,
    current_user: User = Depends(get_current_user),
):
    return await sensor_service.get_for_user(sensor_id, current_user)


@router.post("/device/{device_id}", response_model=SensorRead)
async def create_sensor(
    device_id: int,
    data: SensorCreate,
    current_user: User = Depends(get_current_user),
):
    return await sensor_service.create_for_device(device_id, data, current_user)


@router.put("/{sensor_id}", response_model=SensorRead)
async def update_sensor(
    sensor_id: int,
    data: SensorUpdate,
    current_user: User = Depends(get_current_user),
):
    return await sensor_service.update_for_user(sensor_id, data, current_user)


@router.delete("/{sensor_id}", response_model=DeletedResponse)
async def delete_sensor(
    sensor_id: int,
    current_user: User = Depends(get_current_user),
):
    return await sensor_service.delete_for_user(sensor_id, current_user)
