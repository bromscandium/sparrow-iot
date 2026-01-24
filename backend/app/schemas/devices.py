from datetime import datetime
from pydantic import BaseModel, ConfigDict


class SensorRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    type: str
    unit: str
    current_value: float | None
    min_value: float | None
    max_value: float | None
    status: str
    enabled: bool


class DeviceCreate(BaseModel):
    id: int
    name: str
    location: str = ""


class DeviceUpdate(BaseModel):
    name: str | None = None
    location: str | None = None
    offline_timeout: int | None = None
    alerts_enabled: bool | None = None
    email_notifications: bool | None = None


class DeviceRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    location: str
    is_online: bool
    offline_timeout: int
    alerts_enabled: bool
    email_notifications: bool
    last_seen: datetime | None
    created_at: datetime
    sensors: list[SensorRead] = []
