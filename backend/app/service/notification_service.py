from app.models.models import Notification, User
from app.utils.emails import send_email


async def create_notification(
    *,
    user: User,
    message: str,
    send_email_flag: bool = True,
):
    notification = await Notification.create(
        user=user,
        message=message,
    )

    if send_email_flag:
        await send_email(
            to_email=user.email,
            subject="New notification",
            body=message,
        )

    return notification
