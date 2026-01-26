import time
from machine import Pin, I2C, ADC
from embedded.sensors.dht_22 import DHT22Sensor
from embedded.sensors.ds3231 import RTCManager


class SensorsManager:
    def __init__(self):
        self.dht22 = None
        self.rtc = None
        self.button_gp14 = None
        self.button_gp20 = None
        self.gp20_count = 0
        self.gp20_last_time = None
        self.last_dht_read = 0
        
        self.mq9_analog = ADC(Pin(27))
        self.mq5_analog = ADC(Pin(28))
        self.mq9_digital = Pin(26, Pin.IN)
        self.mq5_digital = Pin(7, Pin.IN)

        try:
            self.dht22 = DHT22Sensor(pin=16)
            print("[SENSORS] DHT22 initialized OK")
        except Exception as e:
            print(f"[SENSORS] DHT22 init failed: {e}")
            
        try:
            i2c = I2C(1, sda=Pin(2), scl=Pin(3))
            self.rtc = RTCManager(i2c_id=1, sda=2, scl=3)
            self.rtc.sync_from_ds3231()
            print("[SENSORS] DS3231 RTC initialized OK")
        except Exception as e:
            print(f"[SENSORS] DS3231 init failed: {e}")

        try:
            self.button_gp20 = Pin(20, Pin.IN, Pin.PULL_UP)
            self.button_gp20.irq(trigger=Pin.IRQ_FALLING, handler=self._gp20_handler)
            print("[SENSORS] Button GP20 initialized")
        except Exception as e:
            print(f"[SENSORS] Button GP20 init failed: {e}")
            
    def get_iso_timestamp(self):
        if self.rtc:
            return self.rtc.get_iso_timestamp()
        return None

    def _gp20_handler(self, pin):
        self.gp20_count += 1
        self.gp20_last_time = time.time()
        print(f"[BUTTON] GP20 pressed (count: {self.gp20_count})")

    def read_dht_safe(self):
        """Safe reading of DHT22 with a minimum interval of 2.5 seconds"""
        now = time.time()
        
        if now - self.last_dht_read < 2.5:
            wait_time = 2.5 - (now - self.last_dht_read)
            time.sleep(wait_time)
            print(f"[SENSORS] DHT22 wait {wait_time:.1f}s")
        
        self.last_dht_read = time.time()
        
        if self.dht22 is None:
            return {"ok": False, "temperature": None, "humidity": None}
        
        return self.dht22.read()
    
    def read_gas_sensors(self):
        try:
            mq9_value = self.mq9_analog.read_u16()
            mq5_value = self.mq5_analog.read_u16()
            
            return {
                "ok": True,
                "mq9_analog": mq9_value,
                "mq5_analog": mq5_value
            }
        except Exception as e:
            print(f"[GAS] Error: {e}")
            return {"ok": False, "error": str(e)}

    def get_diagnostics(self):
        sensors = []
        data = self.read_dht_safe()
        
        if data["ok"]:
            sensors.append({
                "name": "Temperature",
                "type": "DHT22",
                "working": True,
                "value": f"{data['temperature']:.1f}°C"
            })
            sensors.append({
                "name": "Humidity", 
                "type": "DHT22",
                "working": True,
                "value": f"{data['humidity']:.1f}%"
            })
        else:
            sensors.extend([
                {"name": "Temperature", "type": "DHT22", "working": False, "value": "Read failed"},
                {"name": "Humidity", "type": "DHT22", "working": False, "value": "Read failed"}
            ])

        gas_data = self.read_gas_sensors()
        if gas_data["ok"]:
            sensors.extend([
                {
                    "name": "CO/Combustible Gas",
                    "type": "MQ-9",
                    "working": True,
                    "value": f"Level: {gas_data['mq9_analog']}"
                },
                {
                    "name": "LPG/Natural Gas",
                    "type": "MQ-5",
                    "working": True,
                    "value": f"Level: {gas_data['mq5_analog']}"
                }
            ])
        else:
            sensors.extend([
                {"name": "CO/Combustible Gas", "type": "MQ-9", "working": False, "value": "Read failed"},
                {"name": "LPG/Natural Gas", "type": "MQ-5", "working": False, "value": "Read failed"}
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
