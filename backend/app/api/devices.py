from fastapi import APIRouter, Depends
from app.models import User
from app.schemas.devices import DeviceCreate, DeviceUpdate, DeviceRead
from app.schemas.common import DeletedResponse, ControlResponse
from app.dependencies.auth import get_current_user
from app.services import devices as device_service

router = APIRouter(prefix="/devices", tags=["Devices"])


@router.get("/", response_model=list[DeviceRead])
async def list_devices(current_user: User = Depends(get_current_user)):
    return await device_service.list_all(current_user)


@router.get("/{device_id}", response_model=DeviceRead)
async def get_device(device_id: int, current_user: User = Depends(get_current_user)):
    return await device_service.get_by_id_for_user(device_id, current_user)


@router.post("/", response_model=DeviceRead)
async def create_device(
    data: DeviceCreate,
    current_user: User = Depends(get_current_user),
):
    return await device_service.create_for_user(data, current_user)


@router.put("/{device_id}", response_model=DeviceRead)
async def update_device(
    device_id: int,
    data: DeviceUpdate,
    current_user: User = Depends(get_current_user),
):
    return await device_service.update_for_user(device_id, data, current_user)


@router.delete("/{device_id}", response_model=DeletedResponse)
async def delete_device(device_id: int, current_user: User = Depends(get_current_user)):
    return await device_service.delete_for_user(device_id, current_user)


@router.post("/{device_id}/control/{actuator}", response_model=ControlResponse)
async def control(
    device_id: int,
    actuator: str,
    payload: dict,
    current_user: User = Depends(get_current_user),
):
    return await device_service.control_actuator(device_id, actuator, payload, current_user)
