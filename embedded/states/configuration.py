from embedded.fsm import State
import network
from embedded.webapp.app import start_webapp, config_saved
import time
from embedded.webapp.state import is_ap_initialized, mark_ap_initialized, set_wifi_status



class Configuration(State):
    def run(self):
        print("[CONFIGURATION] Mode enabled")

        ap = network.WLAN(network.AP_IF)

        # --- AP запуск ONLY ONCE ---
        if not is_ap_initialized():
            print("[CONFIGURATION] Starting AP for the FIRST time...")
            ap.active(True)
            ap.config(ssid="Sparrow IoT", key="00000000")
            mark_ap_initialized(True)
        else:
            print("[CONFIGURATION] AP already initialized → not restarting")
            if not ap.active():
                ap.active(True)

        print("[CONFIGURATION] AP ready →", ap.ifconfig()[0])

        # WebServer start only once
        start_webapp()

        print("[CONFIGURATION] Waiting for user WiFi input...")

        # Clear previous WiFi status
        set_wifi_status("idle")

        while not config_saved():
            time.sleep(0.5)

        print("[CONFIGURATION] WiFi saved → going to commissioning")

        return self.next("commissioning")