import pytest
from tortoise import Tortoise
from app.models import User, Device, Sensor, Notification, SensorReading


@pytest.fixture(scope="function")
async def db():
    await Tortoise.init(
        db_url="sqlite://:memory:",
        modules={"models": ["app.models"]},
    )
    await Tortoise.generate_schemas()
    yield
    await Tortoise.close_connections()


@pytest.fixture
async def test_user(db) -> User:
    user = User(email="test@example.com", name="Test User")
    user.set_password("password123")
    await user.save()
    return user


@pytest.fixture
async def test_admin(db) -> User:
    user = User(email="admin@example.com", name="Admin User", role="admin")
    user.set_password("adminpass123")
    await user.save()
    return user


@pytest.fixture
async def test_user2(db) -> User:
    user = User(email="test2@example.com", name="Test User 2")
    user.set_password("password456")
    await user.save()
    return user


@pytest.fixture
async def test_device(test_user) -> Device:
    device = await Device.create(
        name="Test Device",
        owner=test_user,
        offline_timeout=15,
    )
    return device


@pytest.fixture
async def test_device2(test_user2) -> Device:
    device = await Device.create(
        name="Test Device 2",
        owner=test_user2,
    )
    return device


@pytest.fixture
async def test_sensor(test_device) -> Sensor:
    sensor = await Sensor.create(
        device=test_device,
        name="Temperature",
        type="temperature",
        unit="°C",
    )
    return sensor


@pytest.fixture
async def test_sensor_humidity(test_device) -> Sensor:
    sensor = await Sensor.create(
        device=test_device,
        name="Humidity",
        type="humidity",
        unit="%",
    )
    return sensor


@pytest.fixture
async def test_notification(test_user) -> Notification:
    notification = await Notification.create(
        user=test_user,
        message="Test notification",
    )
    return notification


@pytest.fixture
async def test_reading(test_sensor) -> SensorReading:
    reading = await SensorReading.create(
        sensor=test_sensor,
        value=25.5,
    )
    return reading