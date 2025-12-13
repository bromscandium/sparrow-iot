import dht
from machine import Pin

class DHT22Sensor:
    def __init__(self, pin):
        self.sensor = dht.DHT22(Pin(pin))

    def read(self):
        try:
            self.sensor.measure()
            temp = self.sensor.temperature()
            hum = self.sensor.humidity()

            if temp is None or hum is None:
                return {"ok": False, "temperature": None, "humidity": None}

            return {"ok": True, "temperature": temp, "humidity": hum}

        except Exception as e:
            return {"ok": False, "temperature": None, "humidity": None}
