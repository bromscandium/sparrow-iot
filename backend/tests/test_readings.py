import pytest
from datetime import datetime, timedelta, UTC
from app.services import readings as reading_service
from app.models import SensorReading


class TestReadingsService:
    async def test_get_history_for_user(self, db, test_user, test_sensor, test_reading):
        result = await reading_service.get_history_for_user(
            test_sensor.id, test_user
        )

        assert len(result) >= 1
        assert result[0].value == test_reading.value

    async def test_get_history_for_user_sensor_not_found(self, db, test_user):
        with pytest.raises(Exception) as exc_info:
            await reading_service.get_history_for_user(99999, test_user)

        assert exc_info.value.status_code == 404

    async def test_get_history_for_user_other_user_denied(self, db, test_user2, test_sensor):
        with pytest.raises(Exception) as exc_info:
            await reading_service.get_history_for_user(test_sensor.id, test_user2)

        assert exc_info.value.status_code == 403

    async def test_get_history_with_date_filters(self, db, test_user, test_sensor):
        now = datetime.now(UTC)
        old_reading = await SensorReading.create(
            sensor=test_sensor,
            value=10.0,
        )
        old_reading.timestamp = now - timedelta(days=2)
        await old_reading.save()

        new_reading = await SensorReading.create(
            sensor=test_sensor,
            value=20.0,
        )

        all_results = await reading_service.get_history_for_user(
            test_sensor.id, test_user
        )
        assert len(all_results) >= 2

        recent_results = await reading_service.get_history_for_user(
            test_sensor.id,
            test_user,
            start=now - timedelta(days=1),
        )

        assert len(recent_results) < len(all_results)

    async def test_get_history_with_limit(self, db, test_user, test_sensor):
        for i in range(5):
            await SensorReading.create(
                sensor=test_sensor,
                value=float(i),
            )

        result = await reading_service.get_history_for_user(
            test_sensor.id,
            test_user,
            limit=3,
        )

        assert len(result) == 3
