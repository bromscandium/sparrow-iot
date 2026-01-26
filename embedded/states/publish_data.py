from embedded.fsm import State
from embedded.boot import load_settings
from embedded.lib.umqtt.simple import MQTTClient
import json
import os
import time
import network

MEASUREMENTS_FILE = "/embedded/measurements.json"


class PublishData(State):
    def disconnect_wifi(self):
        try:
            wlan = network.WLAN(network.STA_IF)
            wlan.disconnect()
            wlan.active(False)
            print("[PUBLISH_DATA] WiFi disconnected")
        except Exception as e:
            print(f"[PUBLISH_DATA] WiFi disconnect error: {e}")

    def run(self):
        print("[PUBLISH_DATA] Publishing measurements to MQTT...")
        
        settings = load_settings()
        
        try:
            if "measurements.json" not in os.listdir("/embedded"):
                print("[PUBLISH_DATA] No measurements file")
                self.disconnect_wifi()
                return self.next("error")
            
            with open(MEASUREMENTS_FILE, "r") as f:
                measurements = json.load(f)
            
            if len(measurements) < 5:
                print(f"[PUBLISH_DATA] Only {len(measurements)} measurements, skipping")
                self.disconnect_wifi()
                return self.next("operation")
            
            last_5 = measurements[-5:]
            
            client_id = f"pico_{int(time.time())}"
            
            client = MQTTClient(
                client_id=client_id,
                server=settings["mqtt_server"],
                port=settings["mqtt_port"],
                user=settings["mqtt_user"],
                password=settings["mqtt_password"],
                keepalive=60,
                ssl=settings["mqtt_ssl"]
            )
            
            print("[PUBLISH_DATA] Connecting to MQTT broker...")
            client.connect()
            print("[PUBLISH_DATA] MQTT connected")
            
            payload = json.dumps(last_5)
            topic = "logs/test/57801/sensors"
            
            client.publish(topic, payload.encode())
            print(f"[PUBLISH_DATA] Published 5 measurements to topic: {topic}")
            
            client.disconnect()
            print("[PUBLISH_DATA] MQTT disconnected")
            
            remaining_measurements = measurements[:-5]
            with open(MEASUREMENTS_FILE, "w") as f:
                json.dump(remaining_measurements, f)
            
            print(f"[PUBLISH_DATA] Deleted 5 sent measurements, {len(remaining_measurements)} remaining")
            
            
            self.disconnect_wifi()
            
            print("[PUBLISH_DATA] Success → operation")
            return self.next("operation")
            
        except Exception as e:
            print(f"[PUBLISH_DATA] Error: {e}")
            self.disconnect_wifi()
            return self.next("error")
