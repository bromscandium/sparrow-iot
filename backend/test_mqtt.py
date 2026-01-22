import asyncio
import sys
import ssl
import json
from aiomqtt import Client
from app.config import settings

if sys.platform == "win32":
    asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())


async def enter_data(device_id, value):
    ssl_ctx = ssl.create_default_context()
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


value = {
    "ok": True,
    "device": {
        "id": 2,
        "sensors":
        [
            {
                "name": 'humidity',
                "value": '23213'
            },
            {
                "name": 'temperature',
                "value": '213213'
            },
            {
                "name": 'ttwewwe',
                "value": '21313'
            }
        ]
    }
}

if __name__ == "__main__":
    asyncio.run(enter_data("2", value))
