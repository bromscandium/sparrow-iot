import asyncio
from datetime import datetime, timedelta, UTC
from app.models import Device
from app.services import notifications as notification_service
from app.websockets.manager import broadcast
from app.utils import get_logger

logger = get_logger("tasks.offline_checker")

CHECK_INTERVAL = 60

_task = None


async def check_offline_devices():
    while True:
        try:
            await asyncio.sleep(CHECK_INTERVAL)

            devices = await Device.filter(is_online=True).prefetch_related("owner")
            now = datetime.now(UTC)

            for device in devices:
                if device.last_seen is None:
                    continue

                timeout_minutes = device.offline_timeout or 15
                threshold = now - timedelta(minutes=timeout_minutes)

                if device.last_seen < threshold:
                    device.is_online = False
                    await device.save(update_fields=["is_online"])

                    logger.warning(f"Device '{device.name}' (ID: {device.id}) went offline")

                    if device.alerts_enabled:
                        owner = await device.owner
                        message = f"Device '{device.name}' is offline. Last seen: {device.last_seen.strftime('%Y-%m-%d %H:%M:%S')}"

                        await notification_service.create(
                            user=owner,
                            message=message,
                            send_email_notification=device.email_notifications
                        )

                        alert_broadcast = {
                            "type": "alert",
                            "alert_type": "device_offline",
                            "device_id": device.id,
                            "device_name": device.name,
                            "message": message,
                        }
                        await broadcast(alert_broadcast)

                        logger.info(f"Offline notification sent for device {device.id}")

        except asyncio.CancelledError:
            logger.info("Offline checker stopped")
            break
        except Exception as e:
            logger.error(f"Error in offline checker: {e}")
            await asyncio.sleep(CHECK_INTERVAL)


async def start_offline_checker():
    global _task
    if _task is None:
        _task = asyncio.create_task(check_offline_devices())
        logger.info("Offline checker started")
    return _task


async def stop_offline_checker():
    global _task
    if _task:
        _task.cancel()
        try:
            await _task
        except asyncio.CancelledError:
            pass
        _task = None
        logger.info("Offline checker stopped")
