import os
from dotenv import load_dotenv

load_dotenv()
BROKER = os.getenv("HIVEMQ_BROKER")
PORT = int(os.getenv("HIVEMQ_PORT", 8883))
USER = os.getenv("HIVEMQ_USER")
PASSWORD = os.getenv("HIVEMQ_PASSWORD")
TOPIC_PREFIX = os.getenv("MQTT_TOPIC_PREFIX")
POSTGRES_USER = os.getenv("POSTGRES_USER")
POSTGRES_PASSWORD = os.getenv("POSTGRES_PASSWORD")
POSTGRES_DB = os.getenv("POSTGRES_DB")
POSTGRES_HOST = os.getenv("POSTGRES_HOST")
POSTGRES_PORT = int(os.getenv("POSTGRES_PORT"))
