from datetime import datetime
from pydantic import BaseModel, ConfigDict


class SensorCreate(BaseModel):
    name: str = ""
    type: str = "unknown"
    unit: str = ""
    min_value: float | None = None
    max_value: float | None = None


class SensorUpdate(BaseModel):
    name: str | None = None
    type: str | None = None
    unit: str | None = None
    min_value: float | None = None
    max_value: float | None = None
    enabled: bool | None = None


class SensorRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    type: str
    unit: str
    current_value: float | None
    min_value: float | None
    max_value: float | None
    status: str
    enabled: bool
    last_updated: datetime | None
