import asyncio
import sys
import ssl
import json
from aiomqtt import Client
from app.config import settings

if sys.platform == "win32":
    asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())


async def enter_data(device_id, value):
    ssl_ctx = ssl.create_default_context() if settings.HIVEMQ_PORT == 8883 else None
    async with Client(
            settings.HIVEMQ_BROKER,
            settings.HIVEMQ_PORT,
            username=settings.HIVEMQ_USER,
            password=settings.HIVEMQ_PASSWORD,
            tls_context=ssl_ctx
    ) as client:
        topic = f"{settings.MQTT_TOPIC_PREFIX}/{device_id}/sensors"
        message = json.dumps(value)
        await client.publish(topic, message.encode())
        print(f"Published to {topic}: {message}")


value = [
    {
        "temperature": 23.4,
        "humidity": 53.3,
        "mq5_alert": 1,
        "mq9_alert": 1,
        "mq5_analog": 24037,
        "mq9_analog": 14163,
        "timestamp": "2026-01-22T19:19:10"
    }
]

if __name__ == "__main__":
    asyncio.run(enter_data("1", value))
