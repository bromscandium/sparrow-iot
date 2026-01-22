import pytest
from tortoise import Tortoise
from app.models import User, Device, Sensor, Notification, SensorReading
from app.utils.jwt import create_token


@pytest.fixture(scope="function")
async def db():
    """Initialize test database."""
    await Tortoise.init(
        db_url="sqlite://:memory:",
        modules={"models": ["app.models"]},
    )
    await Tortoise.generate_schemas()
    yield
    await Tortoise.close_connections()


@pytest.fixture
async def test_user(db) -> User:
    """Create a test user."""
    user = User(email="test@example.com", name="Test User")
    user.set_password("password123")
    await user.save()
    return user


@pytest.fixture
async def test_admin(db) -> User:
    """Create a test admin user."""
    user = User(email="admin@example.com", name="Admin User", role="admin")
    user.set_password("adminpass123")
    await user.save()
    return user


@pytest.fixture
async def test_user2(db) -> User:
    """Create a second test user."""
    user = User(email="test2@example.com", name="Test User 2")
    user.set_password("password456")
    await user.save()
    return user


@pytest.fixture
async def test_device(test_user) -> Device:
    """Create a test device."""
    device = await Device.create(
        name="Test Device",
        location="Test Location",
        owner=test_user,
    )
    return device


@pytest.fixture
async def test_sensor(test_device) -> Sensor:
    """Create a test sensor."""
    sensor = await Sensor.create(
        name="Test Sensor",
        device=test_device,
        type="temperature",
        unit="C",
    )
    return sensor


@pytest.fixture
async def test_notification(test_user) -> Notification:
    """Create a test notification."""
    notification = await Notification.create(
        user=test_user,
        message="Test notification",
    )
    return notification


@pytest.fixture
async def test_reading(test_sensor) -> SensorReading:
    """Create a test reading."""
    reading = await SensorReading.create(
        sensor=test_sensor,
        value=25.5,
    )
    return reading
