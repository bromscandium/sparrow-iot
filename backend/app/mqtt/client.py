import ssl
import asyncio
from aiomqtt import Client
from app.config import settings
from app.mqtt.handlers import handle_mqtt_message
from app.utils import get_logger

logger = get_logger("mqtt.client")


async def mqtt_loop():
    ssl_ctx = ssl.create_default_context() if settings.HIVEMQ_PORT == 8883 else None

    logger.info(f"Connecting to MQTT broker {settings.HIVEMQ_BROKER}:{settings.HIVEMQ_PORT}")

    async with Client(
        hostname=settings.HIVEMQ_BROKER,
        port=settings.HIVEMQ_PORT,
        username=settings.HIVEMQ_USER,
        password=settings.HIVEMQ_PASSWORD,
        tls_context=ssl_ctx
    ) as client:
        topic = f"{settings.MQTT_TOPIC_PREFIX}/+/sensors"
        await client.subscribe(topic)
        logger.info(f"Subscribed to topic: {topic}")

        async for message in client.messages:
            logger.info(f"Message received on {message.topic}")
            await handle_mqtt_message(
                str(message.topic),
                message.payload
            )


async def mqtt_runtime_loop():
    while True:
        try:
            await mqtt_loop()
        except Exception as e:
            logger.error(f"MQTT connection error: {e}")
            logger.info("Reconnecting in 5 seconds...")
            await asyncio.sleep(5)
