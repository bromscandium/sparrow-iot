from datetime import datetime
from pydantic import BaseModel, ConfigDict


class ReadingCreate(BaseModel):
    value: float
    raw_payload: str | None = None


class ReadingRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    value: float
    timestamp: datetime
    raw_payload: str | None = None
