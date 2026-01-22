from fastapi import APIRouter, Depends
from app.models import User
from app.schemas.notifications import NotificationCreate, NotificationRead
from app.schemas.common import StatusResponse, DeletedResponse
from app.dependencies.auth import get_current_user
from app.services import notifications as notification_service

router = APIRouter(prefix="/notifications", tags=["Notifications"])


@router.get("/", response_model=list[NotificationRead])
async def list_notifications(current_user: User = Depends(get_current_user)):
    return await notification_service.list_all(current_user)


@router.post("/", response_model=NotificationRead)
async def create_notification(
    data: NotificationCreate,
    current_user: User = Depends(get_current_user),
):
    return await notification_service.create_for_user(current_user, data)


@router.post("/{notification_id}/read", response_model=StatusResponse)
async def mark_as_read(
    notification_id: int,
    current_user: User = Depends(get_current_user),
):
    return await notification_service.mark_as_read_for_user(notification_id, current_user)


@router.delete("/{notification_id}", response_model=DeletedResponse)
async def delete_notification(
    notification_id: int,
    current_user: User = Depends(get_current_user),
):
    return await notification_service.delete_for_user(notification_id, current_user)
