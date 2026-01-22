import pytest
from app.services import sensors as sensor_service
from app.schemas.sensors import SensorCreate, SensorUpdate


class TestSensorsService:
    async def test_list_for_device(self, db, test_user, test_device, test_sensor):
        """Test listing sensors for a device."""
        result = await sensor_service.list_for_device(test_device.id, test_user)

        assert len(result) >= 1
        sensor_names = [s.name for s in result]
        assert test_sensor.name in sensor_names

    async def test_list_for_device_not_found(self, db, test_user):
        """Test listing sensors for nonexistent device fails."""
        with pytest.raises(Exception) as exc_info:
            await sensor_service.list_for_device(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_list_for_device_other_user_denied(self, db, test_user2, test_device):
        """Test user cannot list sensors for other user's device."""
        with pytest.raises(Exception) as exc_info:
            await sensor_service.list_for_device(test_device.id, test_user2)

        assert exc_info.value.status_code == 404

    async def test_get_for_user(self, db, test_user, test_sensor):
        """Test getting sensor by ID."""
        result = await sensor_service.get_for_user(test_sensor.id, test_user)

        assert result.id == test_sensor.id
        assert result.name == test_sensor.name

    async def test_get_for_user_not_found(self, db, test_user):
        """Test getting nonexistent sensor fails."""
        with pytest.raises(Exception) as exc_info:
            await sensor_service.get_for_user(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_get_for_user_other_user_denied(self, db, test_user2, test_sensor):
        """Test user cannot get other user's sensor."""
        with pytest.raises(Exception) as exc_info:
            await sensor_service.get_for_user(test_sensor.id, test_user2)

        assert exc_info.value.status_code == 403

    async def test_create_for_device(self, db, test_user, test_device):
        """Test creating a sensor."""
        data = SensorCreate(name="New Sensor", type="humidity", unit="%")

        result = await sensor_service.create_for_device(test_device.id, data, test_user)

        assert result.id is not None
        assert result.name == "New Sensor"
        assert result.type == "humidity"
        assert result.unit == "%"

    async def test_create_for_device_not_found(self, db, test_user):
        """Test creating sensor for nonexistent device fails."""
        data = SensorCreate(name="New Sensor", type="humidity", unit="%")

        with pytest.raises(Exception) as exc_info:
            await sensor_service.create_for_device(99999, data, test_user)

        assert exc_info.value.status_code == 404

    async def test_update_for_user(self, db, test_user, test_sensor):
        """Test updating a sensor."""
        data = SensorUpdate(name="Updated Sensor")

        result = await sensor_service.update_for_user(test_sensor.id, data, test_user)

        assert result.name == "Updated Sensor"

    async def test_update_for_user_not_found(self, db, test_user):
        """Test updating nonexistent sensor fails."""
        data = SensorUpdate(name="Updated Sensor")

        with pytest.raises(Exception) as exc_info:
            await sensor_service.update_for_user(99999, data, test_user)

        assert exc_info.value.status_code == 404

    async def test_update_for_user_other_user_denied(self, db, test_user2, test_sensor):
        """Test user cannot update other user's sensor."""
        data = SensorUpdate(name="Hacked Sensor")

        with pytest.raises(Exception) as exc_info:
            await sensor_service.update_for_user(test_sensor.id, data, test_user2)

        assert exc_info.value.status_code == 403

    async def test_delete_for_user(self, db, test_user, test_sensor):
        """Test deleting a sensor."""
        result = await sensor_service.delete_for_user(test_sensor.id, test_user)

        assert result.status == "deleted"

        # Verify sensor is deleted
        sensor = await sensor_service.get_by_id(test_sensor.id)
        assert sensor is None

    async def test_delete_for_user_not_found(self, db, test_user):
        """Test deleting nonexistent sensor fails."""
        with pytest.raises(Exception) as exc_info:
            await sensor_service.delete_for_user(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_delete_for_user_other_user_denied(self, db, test_user2, test_sensor):
        """Test user cannot delete other user's sensor."""
        with pytest.raises(Exception) as exc_info:
            await sensor_service.delete_for_user(test_sensor.id, test_user2)

        assert exc_info.value.status_code == 403
