from embedded.fsm import State
from embedded.boot import load_settings
from embedded.sensors.ds3231 import RTCManager
import network
import time
import machine
from embedded.webapp.state import wifi_status, set_wifi_status, mark_ap_initialized


class Commissioning(State):

    def connect_wifi(self, ssid, password, timeout=15):
        wlan = network.WLAN(network.STA_IF)
        wlan.active(True)
        wlan.connect(ssid, password)

        print("[COMMISSIONING] Connecting to WiFi:", ssid)

        start = time.time()
        while time.time() - start < timeout:
            if wlan.isconnected():
                print("[COMMISSIONING] Connected:", wlan.ifconfig())
                return True
            time.sleep(0.5)

        return False


    def run(self):
        settings_before = load_settings()
        ssid = settings_before.get("wifi_ssid")
        password = settings_before.get("wifi_password")

        set_wifi_status("testing")

        # ---- Single attempt ----
        if self.connect_wifi(ssid, password):
            set_wifi_status("ok")
            print("[COMMISSIONING] WiFi OK — waiting for reboot button")

            # Reset AP state so next boot does not start AP
            mark_ap_initialized(False)

            while True:
                time.sleep(1)

        # ---- FAIL ----
        set_wifi_status("fail")
        print("[COMMISSIONING] FAIL — waiting 3 minutes for new WiFi settings...")

        wait_start = time.time()

        while time.time() - wait_start < 180:
            time.sleep(1)

            # Check if user updated WiFi settings
            settings_now = load_settings()
            if (
                settings_now.get("wifi_ssid") != ssid or
                settings_now.get("wifi_password") != password
            ):
                print("[COMMISSIONING] New WiFi settings received → back to configuration")
                return self.next("configuration")

        print("[COMMISSIONING] Timeout 3 minutes — no new settings. Shutting down.")
        return machine.deepsleep()
