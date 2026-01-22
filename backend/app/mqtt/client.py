import ssl
import asyncio
from aiomqtt import Client
from app.config import settings
from app.mqtt.handlers import handle_mqtt_message


async def mqtt_loop():
    ssl_ctx = ssl.create_default_context()

    async with Client(
        hostname=settings.HIVEMQ_BROKER,
        port=settings.HIVEMQ_PORT,
        username=settings.HIVEMQ_USER,
        password=settings.HIVEMQ_PASSWORD,
        tls_context=ssl_ctx
    ) as client:

        await client.subscribe(f"{settings.MQTT_TOPIC_PREFIX}/+/sensors")

        async for message in client.messages:
            await handle_mqtt_message(
                str(message.topic),
                message.payload
            )


async def mqtt_runtime_loop():
    while True:
        try:
            await mqtt_loop()
        except Exception:
            await asyncio.sleep(5)
