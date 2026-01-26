import pytest
from datetime import datetime, timedelta, UTC
from app.services import devices as device_service
from app.schemas.devices import DeviceCreate, DeviceUpdate
from app.models import Device


class TestDeviceModel:
    async def test_create_device(self, db, test_user):
        device = await Device.create(
            name="Test Device",
            owner=test_user,
        )

        assert device.id is not None
        assert device.name == "Test Device"
        assert device.is_online is False
        assert device.offline_timeout == 15
        assert device.alerts_enabled is True

    async def test_device_defaults(self, db, test_user):
        device = await Device.create(name="Default Device", owner=test_user)

        assert device.offline_timeout == 15
        assert device.alerts_enabled is True
        assert device.email_notifications is True
        assert device.is_online is False
        assert device.last_seen is None


class TestDeviceService:
    async def test_list_all(self, db, test_user, test_device):
        result = await device_service.list_all(test_user)

        assert len(result) >= 1
        device_names = [d.name for d in result]
        assert test_device.name in device_names

    async def test_list_all_empty(self, db, test_user2):
        result = await device_service.list_all(test_user2)

        assert len(result) == 0

    async def test_list_all_only_own_devices(self, db, test_user, test_device, test_device2):
        result = await device_service.list_all(test_user)

        device_ids = [d.id for d in result]
        assert test_device.id in device_ids
        assert test_device2.id not in device_ids

    async def test_get_by_id(self, db, test_user, test_device):
        result = await device_service.get_by_id_for_user(test_device.id, test_user)

        assert result.id == test_device.id
        assert result.name == test_device.name

    async def test_get_by_id_not_found(self, db, test_user):
        with pytest.raises(Exception) as exc_info:
            await device_service.get_by_id_for_user(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_get_by_id_other_user_denied(self, db, test_user2, test_device):
        with pytest.raises(Exception) as exc_info:
            await device_service.get_by_id_for_user(test_device.id, test_user2)

        assert exc_info.value.status_code == 404

    async def test_create(self, db, test_user):
        from app.models import User
        system_user = User(email="system@local", name="System")
        system_user.set_password("system")
        await system_user.save()

        unclaimed_device = await Device.create(
            id=12345,
            name="Unclaimed Device",
            owner=system_user,
        )

        data = DeviceCreate(id=12345, name="New Device")
        result = await device_service.create_for_user(data, test_user)

        assert result.id == 12345
        assert result.name == "New Device"
        assert result.offline_timeout == 15
        assert result.sensors == []

    async def test_update_name(self, db, test_user, test_device):
        data = DeviceUpdate(name="Updated Device")
        result = await device_service.update_for_user(test_device.id, data, test_user)

        assert result.name == "Updated Device"

    async def test_update_offline_timeout(self, db, test_user, test_device):
        data = DeviceUpdate(offline_timeout=30)
        result = await device_service.update_for_user(test_device.id, data, test_user)

        assert result.offline_timeout == 30

    async def test_update_alerts_enabled(self, db, test_user, test_device):
        data = DeviceUpdate(alerts_enabled=False)
        result = await device_service.update_for_user(test_device.id, data, test_user)

        assert result.alerts_enabled is False

    async def test_update_not_found(self, db, test_user):
        data = DeviceUpdate(name="Updated Device")
        with pytest.raises(Exception) as exc_info:
            await device_service.update_for_user(99999, data, test_user)

        assert exc_info.value.status_code == 404

    async def test_update_other_user_denied(self, db, test_user2, test_device):
        data = DeviceUpdate(name="Hacked Device")
        with pytest.raises(Exception) as exc_info:
            await device_service.update_for_user(test_device.id, data, test_user2)

        assert exc_info.value.status_code == 404

    async def test_delete(self, db, test_user, test_device):
        result = await device_service.delete_for_user(test_device.id, test_user)

        assert result.status == "deleted"
        device = await Device.get_or_none(id=test_device.id)
        assert device is None

    async def test_delete_not_found(self, db, test_user):
        with pytest.raises(Exception) as exc_info:
            await device_service.delete_for_user(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_delete_other_user_denied(self, db, test_user2, test_device):
        with pytest.raises(Exception) as exc_info:
            await device_service.delete_for_user(test_device.id, test_user2)

        assert exc_info.value.status_code == 404


class TestDeviceOnlineStatus:
    async def test_device_initially_offline(self, db, test_device):
        assert test_device.is_online is False

    async def test_device_last_seen_initially_none(self, db, test_device):
        assert test_device.last_seen is None

    async def test_device_update_last_seen(self, db, test_device):
        now = datetime.now(UTC)
        test_device.last_seen = now
        test_device.is_online = True
        await test_device.save()

        await test_device.refresh_from_db()
        assert test_device.is_online is True
        assert test_device.last_seen is not None
