from pydantic import BaseModel
from typing import Any


class StatusResponse(BaseModel):
    status: str


class DeletedResponse(StatusResponse):
    status: str = "deleted"


class LogoutResponse(StatusResponse):
    status: str = "logged out"


class ControlResponse(BaseModel):
    status: str = "sent"
    topic: str
    payload: dict[str, Any]
