from datetime import datetime
from fastapi import APIRouter, Depends, Query
from app.models import User
from app.schemas.readings import ReadingRead
from app.dependencies.auth import get_current_user
from app.services import readings as reading_service

router = APIRouter(prefix="/readings", tags=["Readings"])


@router.get("/sensor/{sensor_id}", response_model=list[ReadingRead])
async def get_sensor_history(
    sensor_id: int,
    start: datetime | None = Query(None, description="Start datetime for filtering"),
    end: datetime | None = Query(None, description="End datetime for filtering"),
    limit: int = Query(100, description="Max number of readings to return"),
    current_user: User = Depends(get_current_user),
):
    return await reading_service.get_history_for_user(sensor_id, current_user, start, end, limit)
