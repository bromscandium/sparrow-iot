import pytest
from app.services import users as user_service
from app.schemas.users import UserUpdate


class TestUsersService:
    async def test_list_all_as_admin(self, db, test_admin, test_user):
        result = await user_service.list_all(test_admin)

        assert len(result.users) >= 2
        emails = [u.email for u in result.users]
        assert test_admin.email in emails
        assert test_user.email in emails

    async def test_list_all_as_non_admin_denied(self, db, test_user):
        with pytest.raises(Exception) as exc_info:
            await user_service.list_all(test_user)

        assert exc_info.value.status_code == 403
        assert "Admin access required" in str(exc_info.value.detail)

    async def test_get_by_id_self(self, db, test_user):
        result = await user_service.get_by_id_for_user(test_user.id, test_user)

        assert result.id == test_user.id
        assert result.email == test_user.email

    async def test_get_by_id_other_denied(self, db, test_user, test_user2):
        """Test user cannot get other user's data."""
        with pytest.raises(Exception) as exc_info:
            await user_service.get_by_id_for_user(test_user2.id, test_user)

        assert exc_info.value.status_code == 403

    async def test_get_by_id_as_admin(self, db, test_admin, test_user):
        """Test admin can get any user's data."""
        result = await user_service.get_by_id_for_user(test_user.id, test_admin)

        assert result.id == test_user.id
        assert result.email == test_user.email

    async def test_get_by_id_not_found(self, db, test_admin):
        """Test getting nonexistent user fails."""
        with pytest.raises(Exception) as exc_info:
            await user_service.get_by_id_for_user(99999, test_admin)

        assert exc_info.value.status_code == 404

    async def test_update_self(self, db, test_user):
        """Test user can update their own data."""
        update_data = UserUpdate(name="Updated Name")

        result = await user_service.update_for_user(test_user.id, update_data, test_user)

        assert result.name == "Updated Name"

    async def test_update_other_denied(self, db, test_user, test_user2):
        """Test user cannot update other user's data."""
        update_data = UserUpdate(name="Hacked Name")

        with pytest.raises(Exception) as exc_info:
            await user_service.update_for_user(test_user2.id, update_data, test_user)

        assert exc_info.value.status_code == 403

    async def test_delete_as_admin(self, db, test_admin, test_user):
        """Test admin can delete users."""
        result = await user_service.delete_by_admin(test_user.id, test_admin)

        assert result.status == "deleted"

        # Verify user is deleted
        user = await user_service.get_by_id(test_user.id)
        assert user is None

    async def test_delete_as_non_admin_denied(self, db, test_user, test_user2):
        """Test non-admin cannot delete users."""
        with pytest.raises(Exception) as exc_info:
            await user_service.delete_by_admin(test_user2.id, test_user)

        assert exc_info.value.status_code == 403
