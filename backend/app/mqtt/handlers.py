import json
from datetime import datetime, UTC
from tortoise.transactions import in_transaction
from app.models import Device, Sensor, SensorReading, User
from app.websockets.manager import broadcast
from app.services import notifications as notification_service


def parse_topic(topic: str) -> str | None:
    parts = topic.split("/")
    return parts[1] if len(parts) >= 2 else None


async def get_system_user() -> User:
    user = await User.get_or_none(email="system@local")
    if not user:
        user = await User.create(email="system@local", password_hash="!", role="admin")
    return user


async def check_thresholds(sensor: Sensor, value: float, device: Device):
    if sensor.max_value is not None and value > sensor.max_value:
        alert_msg = f"Sensor '{sensor.name}' exceeded max: {value} > {sensor.max_value}"
    elif sensor.min_value is not None and value < sensor.min_value:
        alert_msg = f"Sensor '{sensor.name}' below min: {value} < {sensor.min_value}"
    else:
        return

    try:
        owner = await device.owner
        await notification_service.create(user=owner, message=alert_msg, send_email_notification=True)
    except Exception:
        pass


async def handle_mqtt_message(topic: str, payload: bytes):
    text = payload.decode(errors="ignore")
    device_id = parse_topic(topic)

    if not device_id:
        return

    try:
        data = json.loads(text)
        sensors_data = data["device"]["sensors"]
    except Exception:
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

        device.last_seen = datetime.now(UTC)
        device.is_online = True
        await device.save(update_fields=["last_seen", "is_online"])

        existing_sensors_list = await Sensor.filter(device=device)
        existing_sensors = {s.name: s for s in existing_sensors_list}

        for sensor_payload in sensors_data:
            name = sensor_payload.get("name")
            value = sensor_payload.get("value")

            if name is None or value is None:
                continue

            sensor = existing_sensors.get(name)
            if not sensor:
                sensor = await Sensor.create(name=name, device=device)
                existing_sensors[name] = sensor

            sensor.current_value = float(value)
            sensor.last_updated = datetime.now(UTC)
            await sensor.save(update_fields=["current_value", "last_updated"])

            await SensorReading.create(
                sensor=sensor,
                value=float(value),
                raw_payload=text
            )

            await check_thresholds(sensor, float(value), device)

            try:
                msg = {
                    "type": "sensor_update",
                    "device": device.id,
                    "sensor": name,
                    "value": float(value)
                }
                print(f"[WS] Broadcasting: {msg}")
                await broadcast(msg)
            except Exception as e:
                print(f"[WS] Broadcast error: {e}")
