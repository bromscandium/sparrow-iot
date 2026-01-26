import pytest
from app.services import sensors as sensor_service
from app.schemas.sensors import SensorCreate, SensorUpdate
from app.models import Sensor


class TestSensorModel:
    async def test_create_sensor(self, db, test_device):
        sensor = await Sensor.create(
            device=test_device,
            name="Temperature",
            type="temperature",
            unit="°C",
        )

        assert sensor.id is not None
        assert sensor.name == "Temperature"
        assert sensor.type == "temperature"
        assert sensor.unit == "°C"
        assert sensor.current_value is None

    async def test_sensor_defaults(self, db, test_device):
        sensor = await Sensor.create(
            device=test_device,
            name="Unknown Sensor",
            type="unknown"
        )

        assert sensor.type == "unknown"
        assert sensor.unit == ""
        assert sensor.current_value is None
        assert sensor.status == "good"  # Changed from "normal"
        assert sensor.enabled is True

    async def test_sensor_with_value_and_status(self, db, test_device):
        sensor = await Sensor.create(
            device=test_device,
            name="Temperature",
            type="temperature",
            unit="°C",
            current_value=22.5,
            status="good",
        )

        assert sensor.current_value == 22.5
        assert sensor.status == "good"


class TestSensorService:
    async def test_list_for_device(self, db, test_user, test_device, test_sensor):
        result = await sensor_service.list_for_device(test_device.id, test_user)

        assert len(result) >= 1
        sensor_types = [s.type for s in result]
        assert test_sensor.type in sensor_types

    async def test_list_for_device_not_found(self, db, test_user):
        with pytest.raises(Exception) as exc_info:
            await sensor_service.list_for_device(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_list_for_device_other_user_denied(self, db, test_user2, test_device):
        with pytest.raises(Exception) as exc_info:
            await sensor_service.list_for_device(test_device.id, test_user2)

        assert exc_info.value.status_code == 404

    async def test_get_for_user(self, db, test_user, test_sensor):
        result = await sensor_service.get_for_user(test_sensor.id, test_user)

        assert result.id == test_sensor.id
        assert result.type == test_sensor.type

    async def test_get_for_user_not_found(self, db, test_user):
        with pytest.raises(Exception) as exc_info:
            await sensor_service.get_for_user(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_get_for_user_other_user_denied(self, db, test_user2, test_sensor):
        with pytest.raises(Exception) as exc_info:
            await sensor_service.get_for_user(test_sensor.id, test_user2)

        assert exc_info.value.status_code == 403

    async def test_create_for_device(self, db, test_user, test_device):
        data = SensorCreate(
            name="Humidity",
            type="humidity",
            unit="%"
        )
        result = await sensor_service.create_for_device(test_device.id, data, test_user)

        assert result.id is not None
        assert result.name == "Humidity"
        assert result.type == "humidity"
        assert result.unit == "%"

    async def test_create_for_device_with_config(self, db, test_user, test_device):
        data = SensorCreate(type="temperature")
        result = await sensor_service.create_for_device(test_device.id, data, test_user)

        assert result.type == "temperature"
        assert result.name == "Temperature"  # From config
        assert result.unit == "°C"  # From config

    async def test_create_for_device_not_found(self, db, test_user):
        data = SensorCreate(type="humidity", unit="%")
        with pytest.raises(Exception) as exc_info:
            await sensor_service.create_for_device(99999, data, test_user)

        assert exc_info.value.status_code == 404

    async def test_update_for_user(self, db, test_user, test_sensor):
        data = SensorUpdate(unit="K")
        result = await sensor_service.update_for_user(test_sensor.id, data, test_user)

        assert result.unit == "K"

    async def test_update_name(self, db, test_user, test_sensor):
        data = SensorUpdate(name="My Custom Temperature Sensor")
        result = await sensor_service.update_for_user(test_sensor.id, data, test_user)

        assert result.name == "My Custom Temperature Sensor"

    async def test_update_enabled(self, db, test_user, test_sensor):
        data = SensorUpdate(enabled=False)
        result = await sensor_service.update_for_user(test_sensor.id, data, test_user)

        assert result.enabled is False

    async def test_update_for_user_not_found(self, db, test_user):
        data = SensorUpdate(unit="K")
        with pytest.raises(Exception) as exc_info:
            await sensor_service.update_for_user(99999, data, test_user)

        assert exc_info.value.status_code == 404

    async def test_update_for_user_other_user_denied(self, db, test_user2, test_sensor):
        data = SensorUpdate(unit="hacked")
        with pytest.raises(Exception) as exc_info:
            await sensor_service.update_for_user(test_sensor.id, data, test_user2)

        assert exc_info.value.status_code == 403

    async def test_delete_for_user(self, db, test_user, test_sensor):
        result = await sensor_service.delete_for_user(test_sensor.id, test_user)

        assert result.status == "deleted"
        sensor = await sensor_service.get_by_id(test_sensor.id)
        assert sensor is None

    async def test_delete_for_user_not_found(self, db, test_user):
        with pytest.raises(Exception) as exc_info:
            await sensor_service.delete_for_user(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_delete_for_user_other_user_denied(self, db, test_user2, test_sensor):
        with pytest.raises(Exception) as exc_info:
            await sensor_service.delete_for_user(test_sensor.id, test_user2)

        assert exc_info.value.status_code == 403