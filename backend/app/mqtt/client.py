# app/mqtt/client.py
import ssl
import asyncio
from aiomqtt import Client
from app.config import BROKER, PORT, USER, PASSWORD, TOPIC_PREFIX
from app.mqtt.handlers import handle_mqtt_message

async def mqtt_loop():
    ssl_ctx = ssl.create_default_context()

    async with Client(
        hostname=BROKER,
        port=PORT,
        username=USER,
        password=PASSWORD,
        tls_context=ssl_ctx
    ) as client:

        await client.subscribe(f"{TOPIC_PREFIX}/+/sensors")

        async for message in client.messages:
            await handle_mqtt_message(
                str(message.topic),
                message.payload
            )

async def mqtt_runtime_loop():
    while True:
        try:
            await mqtt_loop()
        except Exception as e:
            print("MQTT error, reconnecting in 5s:", e)
            await asyncio.sleep(5)
