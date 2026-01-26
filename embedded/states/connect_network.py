from embedded.fsm import State
from embedded.boot import load_settings
import network
import time


class ConnectNetwork(State):
    def connect_wifi(self, ssid, password, timeout=15):
        wlan = network.WLAN(network.STA_IF)
        wlan.active(True)
        
        if wlan.isconnected():
            print("[CONNECT_NETWORK] Already connected")
            return True
        
        wlan.connect(ssid, password)
        print(f"[CONNECT_NETWORK] Connecting to WiFi: {ssid}")

        start = time.time()
        while time.time() - start < timeout:
            if wlan.isconnected():
                print("[CONNECT_NETWORK] Connected:", wlan.ifconfig())
                return True
            time.sleep(0.5)
        
        print("[CONNECT_NETWORK] Connection timeout")
        return False

    def run(self):
        settings = load_settings()
        ssid = settings.get("wifi_ssid")
        password = settings.get("wifi_password")
        
        if not ssid or not password:
            print("[CONNECT_NETWORK] WiFi credentials missing")
            return self.next("error")
        
        if self.connect_wifi(ssid, password):
            print("[CONNECT_NETWORK] WiFi OK → publish_data")
            return self.next("publish_data")
        else:
            print("[CONNECT_NETWORK] WiFi failed → error")
            return self.next("error")
