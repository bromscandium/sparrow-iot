from datetime import datetime
from pydantic import BaseModel, ConfigDict


class SensorRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    type: str
    unit: str
    current_value: float | None
    status: str
    min_value: float | None
    max_value: float | None
    enabled: bool


class DeviceCreate(BaseModel):
    name: str
    location: str = ""


class DeviceUpdate(BaseModel):
    name: str | None = None
    location: str | None = None
    alerts_enabled: bool | None = None
    email_notifications: bool | None = None
    auto_update_firmware: bool | None = None


class DeviceRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    location: str
    is_online: bool
    last_seen: datetime | None
    created_at: datetime
    alerts_enabled: bool
    email_notifications: bool
    sensors: list[SensorRead] = []
