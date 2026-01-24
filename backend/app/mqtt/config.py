SENSOR_CONFIGS = {
    "temperature": {
        "name": "Temperature",
        "type": "DHT22",
        "unit": "°C",
        "min_value": -10.0,
        "max_value": 50.0,
    },
    "humidity": {
        "name": "Humidity",
        "type": "DHT22",
        "unit": "%",
        "min_value": 0.0,
        "max_value": 100.0,
    },
    "mq5_analog": {
        "name": "Gas (LPG)",
        "type": "MQ5",
        "unit": "ppm",
        "min_value": 0.0,
        "max_value": 10000.0,
    },
    "mq9_analog": {
        "name": "Gas (CO)",
        "type": "MQ9",
        "unit": "ppm",
        "min_value": 0.0,
        "max_value": 10000.0,
    },
    "mq5_alert": {
        "name": "Gas Alert (LPG)",
        "type": "MQ5",
        "unit": "",
        "min_value": None,
        "max_value": 0.0,
    },
    "mq9_alert": {
        "name": "Gas Alert (CO)",
        "type": "MQ9",
        "unit": "",
        "min_value": None,
        "max_value": 0.0,
    },
}


def get_sensor_config(raw_key: str) -> dict:
    if raw_key in SENSOR_CONFIGS:
        return SENSOR_CONFIGS[raw_key]
    return {
        "name": raw_key.replace("_", " ").title(),
        "type": "unknown",
        "unit": "",
        "min_value": None,
        "max_value": None,
    }
