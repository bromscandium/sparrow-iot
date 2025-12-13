from fastapi import APIRouter, Depends
from app.dependencies.auth import get_current_user
from app.models.models import User, Notification
from app.schemas.notification import (
    NotificationCreate,
    NotificationRead,
)
from app.utils.emails import send_email

router = APIRouter(prefix="/api/notifications", tags=["Notifications"])



@router.post("/")
async def create_notification(
    data: dict,
    current_user: User = Depends(get_current_user),
):
    notification = await Notification.create(
        user=current_user,
        message=data["message"],
    )

    await send_email(
        to_email=current_user.email,
        subject="New Notification",
        body=data["message"],
    )

    return {"status": "sent", "id": notification.id}


@router.get("/", response_model=list[NotificationRead])
async def my_notifications(
    current_user: User = Depends(get_current_user),
):
    notifications = await Notification.filter(
        user=current_user
    ).order_by("-created_at")

    return [
        NotificationRead(
            id=n.id,
            message=n.message,
            is_read=n.is_read,
            created_at=n.created_at,
        )
        for n in notifications
    ]


@router.post("/{notification_id}/read")
async def mark_as_read(
    notification_id: int,
    current_user: User = Depends(get_current_user),
):
    notification = await Notification.get(
        id=notification_id,
        user=current_user,
    )
    notification.is_read = True
    await notification.save()

    return {"status": "ok"}
