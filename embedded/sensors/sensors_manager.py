from machine import Pin
from embedded.sensors.dht_22 import DHT22Sensor


class SensorsManager:
    def __init__(self):
        self.dht22 = None
        self.button_gp14 = None
        self.button_gp20 = None
        self.gp20_count = 0
        self.gp20_last_time = None

        try:
            self.dht22 = DHT22Sensor(pin=15)
        except Exception as e:
            print(f"[SENSORS] DHT22 init failed: {e}")

        try:
            self.button_gp20 = Pin(20, Pin.IN, Pin.PULL_UP)
            self.button_gp20.irq(trigger=Pin.IRQ_FALLING, handler=self._gp20_handler)
            print("[SENSORS] Button GP20 initialized")
        except Exception as e:
            print(f"[SENSORS] Button GP20 init failed: {e}")

    def _gp20_handler(self, pin):
        import time
        self.gp20_count += 1
        self.gp20_last_time = time.time()
        print(f"[BUTTON] GP20 pressed (count: {self.gp20_count})")

    def get_diagnostics(self):
        sensors = []

        if self.dht22:
            data = self.dht22.read()
            sensors.append({
                "name": "Temperature",
                "type": "DHT22",
                "working": data["ok"],
                "value": f"{data['temperature']}°C" if data["ok"] else "N/A"
            })
            sensors.append({
                "name": "Humidity",
                "type": "DHT22",
                "working": data["ok"],
                "value": f"{data['humidity']}%" if data["ok"] else "N/A"
            })
        else:
            sensors.extend([
                {"name": "Temperature", "type": "DHT22", "working": False, "value": "Not initialized"},
                {"name": "Humidity", "type": "DHT22", "working": False, "value": "Not initialized"}
            ])

        sensors.extend([
            {"name": "Light Sensor", "type": "BH1750", "working": False, "value": "Not connected"},
            {"name": "Pressure", "type": "BME280", "working": False, "value": "Not connected"}
        ])

        button_status = {
            "gp20": {
                "count": self.gp20_count,
                "last_press": self.gp20_last_time
            }
        }

        return {"sensors": sensors, "button": button_status}


_manager = None


def get_sensors_manager():
    global _manager
    if _manager is None:
        _manager = SensorsManager()
    return _manager
