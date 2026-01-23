import json
from datetime import datetime, UTC
from tortoise.transactions import in_transaction
from app.models import Device, Sensor, SensorReading, User
from app.websockets.manager import broadcast
from app.services import notifications as notification_service
from app.utils import get_logger

logger = get_logger("mqtt.handlers")

SENSOR_CONFIGS = {
    "temperature": {
        "type": "temperature",
        "unit": "°C",
        "min_value": -10.0,
        "max_value": 50.0,
    },
    "humidity": {
        "type": "humidity",
        "unit": "%",
        "min_value": 0.0,
        "max_value": 100.0,
    },
    "mq5_analog": {
        "type": "mq5",
        "unit": "ppm",
        "min_value": 0.0,
        "max_value": 10000.0,
    },
    "mq9_analog": {
        "type": "mq9",
        "unit": "ppm",
        "min_value": 0.0,
        "max_value": 10000.0,
    },
    "mq5_alert": {
        "type": "mq5_alert",
        "unit": "",
        "min_value": None,
        "max_value": 0.0,
    },
    "mq9_alert": {
        "type": "mq9_alert",
        "unit": "",
        "min_value": None,
        "max_value": 0.0,
    },
}


def get_sensor_config(raw_key: str) -> dict:
    if raw_key in SENSOR_CONFIGS:
        return SENSOR_CONFIGS[raw_key]
    return {
        "type": raw_key,
        "unit": "",
        "min_value": None,
        "max_value": None,
    }


def parse_topic(topic: str) -> str | None:
    parts = topic.split("/")
    return parts[2] if len(parts) >= 3 else None


async def get_system_user() -> User:
    user = await User.get_or_none(email="system@local")
    if not user:
        user = await User.create(email="system@local", password_hash="!", role="admin")
    return user


async def check_thresholds(sensor: Sensor, value: float, device: Device):
    if sensor.max_value is not None and value > sensor.max_value:
        alert_msg = f"Sensor '{sensor.type}' exceeded max: {value} > {sensor.max_value}"
        alert_type = "max_exceeded"
    elif sensor.min_value is not None and value < sensor.min_value:
        alert_msg = f"Sensor '{sensor.type}' below min: {value} < {sensor.min_value}"
        alert_type = "min_exceeded"
    else:
        return

    logger.warning(f"Threshold violation on device {device.id}: {alert_msg}")

    try:
        owner = await device.owner
        notification = await notification_service.create(user=owner, message=alert_msg, send_email_notification=True)
        logger.info(f"Notification created for user {owner.email}")

        alert_broadcast = {
            "type": "alert",
            "alert_type": alert_type,
            "device_id": device.id,
            "device_name": device.name,
            "sensor_type": sensor.type,
            "value": value,
            "threshold": sensor.max_value if alert_type == "max_exceeded" else sensor.min_value,
            "message": alert_msg,
            "notification_id": notification.id
        }
        await broadcast(alert_broadcast)
        logger.info(f"Alert broadcast sent for sensor {sensor.type}")
    except Exception as e:
        logger.error(f"Failed to create notification: {e}")


def extract_sensors(data: list) -> list[dict]:
    if not isinstance(data, list) or len(data) == 0:
        return []

    latest = data[-1]
    sensors = []
    for key, value in latest.items():
        if key == "timestamp":
            continue
        try:
            config = get_sensor_config(key)
            sensors.append({
                "raw_name": key,
                "config": config,
                "value": float(value),
            })
        except (ValueError, TypeError):
            continue
    return sensors


async def handle_mqtt_message(topic: str, payload: bytes):
    text = payload.decode(errors="ignore")
    device_id = parse_topic(topic)

    if not device_id:
        logger.debug(f"Could not parse device ID from topic: {topic}")
        return

    try:
        data = json.loads(text)
    except Exception as e:
        logger.debug(f"Failed to parse JSON payload: {e}")
        return

    sensors_data = extract_sensors(data)
    if not sensors_data:
        logger.debug(f"No sensor data found in payload")
        return

    logger.info(f"Processing message for device {device_id}")

    async with in_transaction():
        device = await Device.get_or_none(id=device_id)
        if not device:
            system_user = await get_system_user()
            device = await Device.create(
                id=int(device_id),
                name=f"Device {device_id}",
                owner=system_user
            )
            logger.info(f"Auto-created device {device_id}")

        device.last_seen = datetime.now(UTC)
        device.is_online = True
        await device.save(update_fields=["last_seen", "is_online"])

        existing_sensors_list = await Sensor.filter(device=device)
        existing_sensors = {s.type: s for s in existing_sensors_list}

        for sensor_payload in sensors_data:
            config = sensor_payload.get("config")
            value = sensor_payload.get("value")
            sensor_type = config.get("type")

            if sensor_type is None or value is None:
                continue

            sensor = existing_sensors.get(sensor_type)
            if not sensor:
                sensor = await Sensor.create(
                    device=device,
                    type=sensor_type,
                    unit=config.get("unit", ""),
                    min_value=config.get("min_value"),
                    max_value=config.get("max_value"),
                )
                existing_sensors[sensor_type] = sensor
                logger.info(f"Auto-created sensor '{sensor_type}' for device {device_id}")

            sensor.current_value = float(value)
            sensor.last_updated = datetime.now(UTC)
            await sensor.save(update_fields=["current_value", "last_updated"])

            await SensorReading.create(
                sensor=sensor,
                value=float(value),
                raw_payload=text
            )

            logger.info(f"Sensor '{sensor_type}' updated: {value}")

            await check_thresholds(sensor, float(value), device)

            try:
                msg = {
                    "type": "sensor_update",
                    "device": device.id,
                    "sensor": sensor_type,
                    "value": float(value)
                }
                await broadcast(msg)
                logger.debug(f"Broadcast sensor update for {sensor_type}")
            except Exception as e:
                logger.error(f"Broadcast error: {e}")
