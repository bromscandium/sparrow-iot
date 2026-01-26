from embedded.fsm import State
from embedded.sensors.sensors_manager import get_sensors_manager
from embedded.sensors.motor_manager import get_motor_manager
from embedded.sensors.led_manager import get_led_manager 
import json
import os

MEASUREMENTS_FILE = "/embedded/measurements.json"

class Operation(State):
    def run(self):
        print("[OPERATION] Measuring sensors...")
        
        sensors_manager = get_sensors_manager()
        motor_manager = get_motor_manager()
        led_manager = get_led_manager() 
        
        if sensors_manager.dht22 is None:
            print("[OPERATION] DHT22 not initialized")
            return self.next("error")
        
        dht_data = sensors_manager.read_dht_safe()
        print(f"[OPERATION] DHT22 data: {dht_data}")
        
        gas_data = sensors_manager.read_gas_sensors()
        print(f"[OPERATION] Gas sensors data: {gas_data}")
        
        if dht_data and dht_data["ok"] and gas_data and gas_data["ok"]:
            temperature = dht_data["temperature"]
            humidity = dht_data["humidity"]
            mq9_value = gas_data["mq9_analog"]
            mq5_value = gas_data["mq5_analog"]
            
            led_status = led_manager.update_all(temperature, humidity, mq5_value, mq9_value)
            print(f"[LED] Status: {led_status}")
            
            motor_speed = motor_manager.update_by_temperature(temperature)
            
            timestamp = sensors_manager.get_iso_timestamp()
            if timestamp is None:
                print("[OPERATION] RTC not available, using fallback")
                import time
                timestamp = str(time.time())
            
            measurement = {
                "timestamp": timestamp,
                "temperature": temperature,
                "humidity": humidity,
                "mq9_analog": mq9_value,
                "mq5_analog": mq5_value,
                "led_status": led_status
            }
            
            print(f"[OPERATION] T={temperature:.1f}°C, H={humidity:.1f}%")
            print(f"[OPERATION] MQ-9={mq9_value}, MQ-5={mq5_value}")
            print(f"[OPERATION] Motor speed: {motor_speed}%")
            print(f"[OPERATION] Timestamp: {timestamp}")

            try:
                measurements = []
                if "measurements.json" in os.listdir("/embedded"):
                    with open(MEASUREMENTS_FILE, "r") as f:
                        measurements = json.load(f)
                
                measurements.append(measurement)

                with open(MEASUREMENTS_FILE, "w") as f:
                    json.dump(measurements, f)
                
                measurement_count = len(measurements)
                print(f"[OPERATION] Saved {measurement_count} measurements")
                
                if measurement_count % 5 == 0:
                    print(f"[OPERATION] 5 measurements reached → connect_network")
                    return self.next("connect_network")
                
            except Exception as e:
                print(f"[OPERATION] File save error: {e}")
                return self.next("error")

            return self.next("sleep")
        else:
            print(f"[OPERATION] Measurement failed - DHT: {dht_data}, Gas: {gas_data}")
            return self.next("error")
