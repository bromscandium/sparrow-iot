import pytest
from app.services import notifications as notification_service
from app.schemas.notifications import NotificationCreate


class TestNotificationsService:
    async def test_list_all(self, db, test_user, test_notification):
        result = await notification_service.list_all(test_user)

        assert len(result) >= 1
        messages = [n.message for n in result]
        assert test_notification.message in messages

    async def test_list_all_empty(self, db, test_user2):
        result = await notification_service.list_all(test_user2)

        assert len(result) == 0

    async def test_create_for_user(self, db, test_user):
        data = NotificationCreate(message="New test notification")

        result = await notification_service.create_for_user(test_user, data)

        assert result.id is not None
        assert result.message == "New test notification"
        assert result.is_read is False

    async def test_mark_as_read_for_user(self, db, test_user, test_notification):
        assert test_notification.is_read is False

        result = await notification_service.mark_as_read_for_user(
            test_notification.id, test_user
        )

        assert result.status == "ok"

        await test_notification.refresh_from_db()
        assert test_notification.is_read is True

    async def test_mark_as_read_not_found(self, db, test_user):
        with pytest.raises(Exception) as exc_info:
            await notification_service.mark_as_read_for_user(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_mark_as_read_other_user_denied(self, db, test_user2, test_notification):
        with pytest.raises(Exception) as exc_info:
            await notification_service.mark_as_read_for_user(
                test_notification.id, test_user2
            )

        assert exc_info.value.status_code == 404

    async def test_delete_for_user(self, db, test_user, test_notification):
        result = await notification_service.delete_for_user(
            test_notification.id, test_user
        )

        assert result.status == "deleted"

        from app.models import Notification
        notification = await Notification.get_or_none(id=test_notification.id)
        assert notification is None

    async def test_delete_not_found(self, db, test_user):
        with pytest.raises(Exception) as exc_info:
            await notification_service.delete_for_user(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_delete_other_user_denied(self, db, test_user2, test_notification):
        with pytest.raises(Exception) as exc_info:
            await notification_service.delete_for_user(
                test_notification.id, test_user2
            )

        assert exc_info.value.status_code == 404
