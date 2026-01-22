import pytest
from app.services import devices as device_service
from app.schemas.devices import DeviceCreate, DeviceUpdate


class TestDevicesService:
    async def test_list_all(self, db, test_user, test_device):
        """Test listing all devices for user."""
        result = await device_service.list_all(test_user)

        assert len(result) >= 1
        device_names = [d.name for d in result]
        assert test_device.name in device_names

    async def test_list_all_empty(self, db, test_user2):
        """Test listing devices for user with no devices."""
        result = await device_service.list_all(test_user2)

        assert len(result) == 0

    async def test_get_by_id(self, db, test_user, test_device):
        """Test getting device by ID."""
        result = await device_service.get_by_id_for_user(test_device.id, test_user)

        assert result.id == test_device.id
        assert result.name == test_device.name

    async def test_get_by_id_not_found(self, db, test_user):
        """Test getting nonexistent device fails."""
        with pytest.raises(Exception) as exc_info:
            await device_service.get_by_id_for_user(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_get_by_id_other_user_denied(self, db, test_user2, test_device):
        """Test user cannot get other user's device."""
        with pytest.raises(Exception) as exc_info:
            await device_service.get_by_id_for_user(test_device.id, test_user2)

        assert exc_info.value.status_code == 404

    async def test_create(self, db, test_user):
        """Test creating a device."""
        data = DeviceCreate(name="New Device", location="New Location")

        result = await device_service.create_for_user(data, test_user)

        assert result.id is not None
        assert result.name == "New Device"
        assert result.location == "New Location"
        assert result.sensors == []

    async def test_update(self, db, test_user, test_device):
        """Test updating a device."""
        data = DeviceUpdate(name="Updated Device")

        result = await device_service.update_for_user(test_device.id, data, test_user)

        assert result.name == "Updated Device"

    async def test_update_not_found(self, db, test_user):
        """Test updating nonexistent device fails."""
        data = DeviceUpdate(name="Updated Device")

        with pytest.raises(Exception) as exc_info:
            await device_service.update_for_user(99999, data, test_user)

        assert exc_info.value.status_code == 404

    async def test_delete(self, db, test_user, test_device):
        """Test deleting a device."""
        result = await device_service.delete_for_user(test_device.id, test_user)

        assert result.status == "deleted"

        # Verify device is deleted
        device = await device_service.get_by_id(test_device.id)
        assert device is None

    async def test_delete_not_found(self, db, test_user):
        """Test deleting nonexistent device fails."""
        with pytest.raises(Exception) as exc_info:
            await device_service.delete_for_user(99999, test_user)

        assert exc_info.value.status_code == 404
