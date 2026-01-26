SENSOR_CONFIGS = {
    "temperature": {
        "name": "Temperature",
        "type": "DHT22",
        "unit": "°C",
        "good": [20.0, 25.0],
        "warning": [18.0, 30.0],
    },
    "humidity": {
        "name": "Humidity",
        "type": "DHT22",
        "unit": "%",
        "good": [40.0, 60.0],
        "warning": [30.0, 70.0],
    },
    "mq5_analog": {
        "name": "Gas (LPG)",
        "type": "MQ5",
        "unit": "ppm",
        "good": [0, 25000],
        "warning": [25000, 40000],
    },
    "mq9_analog": {
        "name": "Gas (CO)",
        "type": "MQ9",
        "unit": "ppm",
        "good": [0, 15000],
        "warning": [15000, 28000],
    },
}


def get_sensor_config(raw_key: str) -> dict:
    if raw_key in SENSOR_CONFIGS:
        return SENSOR_CONFIGS[raw_key]

    return {
        "name": raw_key.replace("_", " ").title(),
        "type": "generic",
        "unit": "",
        "good": [None, None],
        "warning": [None, None],
    }


def calculate_status(sensor_type: str, value: float) -> str:
    config = get_sensor_config(sensor_type)

    good_min, good_max = config["good"]
    warn_min, warn_max = config["warning"]

    if good_min is None or warn_min is None:
        return "good"

    if sensor_type in ["temperature", "humidity"]:
        if value < warn_min or value > warn_max:
            return "critical"
        elif good_min <= value <= good_max:
            return "good"
        else:
            return "warning"

    elif sensor_type in ["mq5_analog", "mq9_analog"]:
        if value > warn_max:
            return "critical"
        elif value <= good_max:
            return "good"
        else:
            return "warning"

    return "good"