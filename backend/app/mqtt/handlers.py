# app/mqtt/handler.py
import json
from datetime import datetime, UTC
from tortoise.transactions import in_transaction
from app.models.models import Device, Sensor, SensorReading, User
from app.ws.manager import broadcast
from app.logger import logger


def parse_topic(topic: str) -> str | None:
    """
    Extract device_id from MQTT topic, e.g. 'devices/12/sensor'
    """
    parts = topic.split("/")
    if len(parts) < 2:
        logger.warning("Malformed topic: %s", topic)
        return None
    return parts[1]


async def get_system_user() -> User:
    user = await User.get_or_none(email="system@local")
    if not user:
        logger.info("Creating system user")
        user = await User.create(
            email="system@local",
            password_hash="!",
            role="admin"
        )
    return user


async def handle_mqtt_message(topic: str, payload: bytes):
    text = payload.decode(errors="ignore")
    device_id = parse_topic(topic)

    if not device_id:
        logger.warning("Device ID not found in topic: %s", topic)
        return

    try:
        data = json.loads(text)
        sensors_data = data["device"]["sensors"]
    except Exception as e:
        logger.error("Invalid MQTT payload from device %s: %s (%s)", device_id, text, e)
        return

    async with in_transaction():
        device = await Device.get_or_none(id=device_id)
        if not device:
            system_user = await get_system_user()
            device = await Device.create(
                id=int(device_id),
                name=f"Device {device_id}",
                owner=system_user
            )
            logger.info("Created new device: %s", device)

        existing_sensors_list = await Sensor.filter(device=device)
        existing_sensors = {s.name: s for s in existing_sensors_list}

        for sensor_payload in sensors_data:
            name = sensor_payload.get("name")
            value = sensor_payload.get("value")

            if name is None or value is None:
                logger.warning("Skipping invalid sensor data: %s", sensor_payload)
                continue

            sensor = existing_sensors.get(name)
            if not sensor:
                sensor = await Sensor.create(name=name, device=device)
                existing_sensors[name] = sensor
                logger.info("Created new sensor '%s' for device %s", name, device_id)

            sensor.last_value = float(value)
            sensor.last_updated = datetime.now(UTC)
            await sensor.save(update_fields=["last_value", "last_updated"])
            logger.info("Updated sensor '%s' of device %s to %s", name, device_id, value)

            await SensorReading.create(
                sensor=sensor,
                value=float(value),
                raw_payload=text
            )
            logger.debug("Stored sensor reading for '%s' (%s)", name, device_id)

            try:
                await broadcast({
                    "type": "sensor_update",
                    "device": device.id,
                    "sensor": name,
                    "value": value
                })
                logger.debug("Broadcasted sensor update for '%s' (%s)", name, device_id)
            except Exception as e:
                logger.error("Failed to broadcast sensor update for '%s' (%s): %s", name, device_id, e)
