import pytest
from app.services import users as user_service
from app.schemas.users import UserUpdate
from app.models import User


class TestUserModel:
    async def test_set_password(self, db):
        user = User(email="test@test.com", name="Test")
        user.set_password("mypassword")

        assert user.password_hash is not None
        assert user.password_hash != "mypassword"

    async def test_check_password_correct(self, db):
        user = User(email="test@test.com", name="Test")
        user.set_password("mypassword")

        assert user.check_password("mypassword") is True

    async def test_check_password_incorrect(self, db):
        user = User(email="test@test.com", name="Test")
        user.set_password("mypassword")

        assert user.check_password("wrongpassword") is False


class TestUserService:
    async def test_get_by_id(self, db, test_user):
        result = await user_service.get_by_id(test_user.id)

        assert result is not None
        assert result.id == test_user.id

    async def test_get_by_id_not_found(self, db):
        result = await user_service.get_by_id(99999)

        assert result is None

    async def test_get_by_email(self, db, test_user):
        result = await user_service.get_by_email(test_user.email)

        assert result is not None
        assert result.email == test_user.email

    async def test_get_by_email_not_found(self, db):
        result = await user_service.get_by_email("notfound@example.com")

        assert result is None

    async def test_list_all_as_admin(self, db, test_admin, test_user):
        result = await user_service.list_all(test_admin)

        assert len(result.users) >= 2
        emails = [u.email for u in result.users]
        assert test_admin.email in emails
        assert test_user.email in emails

    async def test_list_all_as_user_denied(self, db, test_user):
        with pytest.raises(Exception) as exc_info:
            await user_service.list_all(test_user)

        assert exc_info.value.status_code == 403

    async def test_get_by_id_for_user_self(self, db, test_user):
        result = await user_service.get_by_id_for_user(test_user.id, test_user)

        assert result.id == test_user.id
        assert result.email == test_user.email

    async def test_get_by_id_for_user_other_denied(self, db, test_user, test_user2):
        with pytest.raises(Exception) as exc_info:
            await user_service.get_by_id_for_user(test_user2.id, test_user)

        assert exc_info.value.status_code == 403

    async def test_get_by_id_for_user_as_admin(self, db, test_admin, test_user):
        result = await user_service.get_by_id_for_user(test_user.id, test_admin)

        assert result.id == test_user.id

    async def test_get_by_id_for_user_not_found(self, db, test_admin):
        with pytest.raises(Exception) as exc_info:
            await user_service.get_by_id_for_user(99999, test_admin)

        assert exc_info.value.status_code == 404

    async def test_update_for_user_self(self, db, test_user):
        data = UserUpdate(name="Updated Name")
        result = await user_service.update_for_user(test_user.id, data, test_user)

        assert result.name == "Updated Name"

    async def test_update_for_user_other_denied(self, db, test_user, test_user2):
        data = UserUpdate(name="Hacked Name")
        with pytest.raises(Exception) as exc_info:
            await user_service.update_for_user(test_user2.id, data, test_user)

        assert exc_info.value.status_code == 403

    async def test_delete_by_admin(self, db, test_admin, test_user2):
        result = await user_service.delete_by_admin(test_user2.id, test_admin)

        assert result.status == "deleted"
        deleted_user = await user_service.get_by_id(test_user2.id)
        assert deleted_user is None

    async def test_delete_as_non_admin_denied(self, db, test_user, test_user2):
        with pytest.raises(Exception) as exc_info:
            await user_service.delete_by_admin(test_user2.id, test_user)

        assert exc_info.value.status_code == 403
