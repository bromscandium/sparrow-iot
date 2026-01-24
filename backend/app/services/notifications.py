from fastapi import HTTPException
from app.models import Notification, User
from app.schemas.notifications import NotificationCreate, NotificationRead
from app.schemas.common import StatusResponse, DeletedResponse
from app.utils.emails import send_email


def _to_notification_read(notification: Notification) -> NotificationRead:
    return NotificationRead(
        id=notification.id,
        message=notification.message,
        is_read=notification.is_read,
        created_at=notification.created_at,
    )


async def get_all(user: User) -> list[Notification]:
    return await Notification.filter(user=user).order_by("-created_at")


async def create(user: User, message: str, send_email_notification: bool = True) -> Notification:
    notification = await Notification.create(
        user=user,
        message=message,
    )

    if send_email_notification:
        try:
            await send_email(
                to_email=user.email,
                subject="New Notification",
                body=message,
            )
        except Exception:
            pass

    return notification


async def mark_read(notification_id: int, user: User) -> bool:
    notification = await Notification.get_or_none(id=notification_id, user=user)
    if not notification:
        return False

    notification.is_read = True
    await notification.save()
    return True


async def delete(notification_id: int, user: User) -> bool:
    notification = await Notification.get_or_none(id=notification_id, user=user)
    if not notification:
        return False

    await notification.delete()
    return True


async def list_all(user: User) -> list[NotificationRead]:
    notifications = await get_all(user)
    return [_to_notification_read(n) for n in notifications]


async def create_for_user(user: User, data: NotificationCreate) -> NotificationRead:
    notification = await create(user, data.message, send_email_notification=True)
    return _to_notification_read(notification)


async def mark_as_read_for_user(notification_id: int, user: User) -> StatusResponse:
    success = await mark_read(notification_id, user)
    if not success:
        raise HTTPException(status_code=404, detail="Notification not found")
    return StatusResponse(status="ok")


async def delete_for_user(notification_id: int, user: User) -> DeletedResponse:
    success = await delete(notification_id, user)
    if not success:
        raise HTTPException(status_code=404, detail="Notification not found")
    return DeletedResponse()
