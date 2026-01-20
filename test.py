import asyncio
import ssl
import json
from aiomqtt import Client

BROKER = "3952598ab66f44e5b0acf06c8b8c9e25.s1.eu.hivemq.cloud"
PORT = 8883
USER = "prosto"
PASSWORD = "3wES2HeV2_wyX6K"
TOPIC_PREFIX = "device"

async def enter_data(device_id, value):
    ssl_ctx = ssl.create_default_context()
    async with Client(BROKER, PORT, username=USER, password=PASSWORD, tls_context=ssl_ctx) as client:
        topic = f"{TOPIC_PREFIX}/{device_id}/sensors"
        message = json.dumps(value)
        await client.publish(topic, message.encode())
        print(f"Published to {topic}: {message}")

value = {
    "ok": True,
    "device": {
        "id": 1924012312,
        "sensors": [{
            "name": 'humidity',
            "value": '154'
        },
        {
            "name": 'temperature',
            "value": '154'}
        ]
    }
}
asyncio.run(enter_data("1924012312", value))
