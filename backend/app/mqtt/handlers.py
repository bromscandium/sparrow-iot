import json
from datetime import datetime, UTC
from tortoise.transactions import in_transaction
from app.models import Device, Sensor, SensorReading, User
from app.websockets.manager import broadcast
from app.services import notifications as notification_service
from app.utils import get_logger
from app.mqtt.config import get_sensor_config, calculate_status

logger = get_logger("mqtt.handlers")


def parse_topic(topic: str) -> str | None:
    parts = topic.split("/")
    return parts[2] if len(parts) >= 3 else None


async def get_system_user() -> User:
    user = await User.get_or_none(email="system@local")
    if not user:
        user = await User.create(email="system@local", password_hash="!", role="admin")
    return user


async def check_thresholds(sensor: Sensor, value: float, device: Device, raw_key: str):
    """Check thresholds based on sensor config and send alerts if needed."""
    config = get_sensor_config(raw_key)
    warn_range = config.get("warning", [None, None])
    warn_min, warn_max = warn_range

    if warn_min is None or warn_max is None:
        return

    alert_msg = None
    alert_type = None

    if raw_key in ["mq5_analog", "mq9_analog"]:
        if value > warn_max:
            alert_msg = f"Sensor '{sensor.name}' critical level: {value} {sensor.unit}"
            alert_type = "critical"
    else:
        if value > warn_max:
            alert_msg = f"Sensor '{sensor.name}' exceeded max: {value} > {warn_max} {sensor.unit}"
            alert_type = "max_exceeded"
        elif value < warn_min:
            alert_msg = f"Sensor '{sensor.name}' below min: {value} < {warn_min} {sensor.unit}"
            alert_type = "min_exceeded"

    if not alert_msg:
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
            "sensor_name": sensor.name,
            "value": value,
            "message": alert_msg,
            "notification_id": notification.id
        }
        await broadcast(alert_broadcast)
        logger.info(f"Alert broadcast sent for sensor {sensor.name}")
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
                "raw_key": key,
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
                location="",
                owner=system_user
            )
            logger.info(f"Auto-created device {device_id}")

        device.last_seen = datetime.now(UTC)
        device.is_online = True
        await device.save(update_fields=["last_seen", "is_online"])

        existing_sensors_list = await Sensor.filter(device=device)
        existing_sensors = {s.name: s for s in existing_sensors_list}

        for sensor_payload in sensors_data:
            config = sensor_payload.get("config")
            value = sensor_payload.get("value")
            raw_key = sensor_payload.get("raw_key")
            sensor_type = config.get("type")

            if sensor_type is None or value is None:
                continue

            sensor_name = config.get("name", sensor_type)
            sensor = existing_sensors.get(sensor_name)
            if not sensor:
                sensor = await Sensor.create(
                    device=device,
                    name=sensor_name,
                    type=sensor_type,
                    unit=config.get("unit", ""),
                )
                existing_sensors[sensor_name] = sensor
                logger.info(f"Auto-created sensor '{sensor_name}' ({sensor_type}) for device {device_id}")

            status = calculate_status(raw_key, value)

            sensor.current_value = float(value)
            sensor.status = status
            sensor.last_updated = datetime.now(UTC)
            await sensor.save(update_fields=["current_value", "status", "last_updated"])

            await SensorReading.create(
                sensor=sensor,
                value=float(value),
                raw_payload=text
            )

            logger.info(f"Sensor '{sensor_type}' updated: {value}")

            await check_thresholds(sensor, float(value), device, raw_key)

            try:
                msg = {
                    "type": "sensor_update",
                    "device": device.id,
                    "sensor": sensor_name,  # Use sensor name (Temperature/Humidity) not type (DHT22)
                    "value": float(value),
                    "status": status,
                }
                await broadcast(msg)
                logger.debug(f"Broadcast sensor update for {sensor_name}")
            except Exception as e:
                logger.error(f"Broadcast error: {e}")
