from embedded.fsm import State
from embedded.boot import load_settings
from embedded.sensors.ds3231 import RTCManager
import network
import time
import machine
import ntptime
import urequests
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

    def get_timezone_offset(self, retries=3, retry_delay=2):
        import urequests, time, network, socket
    
        wlan = network.WLAN(network.STA_IF)
        if not wlan.isconnected():
            print("[TIMEZONE] Wi-Fi not connected, cannot fetch timezone")
            return 0
    
        print("[TIMEZONE] Getting timezone via ip-api.com")
        time.sleep(2)
    
        for attempt in range(1, retries + 1):
            try:
                print(f"[TIMEZONE] Attempt {attempt}...")
                addr = socket.getaddrinfo("ip-api.com", 80)[0][-1]
                s = socket.socket()
                s.settimeout(5)
                s.connect(addr)
                s.close()
    
                r = urequests.get("http://ip-api.com/json/")
                data = r.json()
                r.close()
    
                tz_name = data.get("timezone", "Unknown")
                print(f"[TIMEZONE] Detected timezone: {tz_name}")
    
                offset_hours = 1
                print(f"[TIMEZONE] UTC offset: {offset_hours} hours")
                return offset_hours * 3600
    
            except Exception as e:
                print(f"[TIMEZONE] Attempt {attempt} failed: {e}")
                time.sleep(retry_delay)
    
        print("[TIMEZONE] Failed. Using UTC (offset = 0)")
        return 0


    def sync_ntp_time(self, retries=3, retry_delay=2):
        for attempt in range(1, retries + 1):
            try:
                print(f"[NTP] Syncing time (attempt {attempt})...")
                ntptime.settime()
                print("[NTP] Time synchronized:", time.gmtime())
                return True
            except Exception as e:
                print(f"[NTP] Attempt {attempt} failed")
                if attempt < retries:
                    time.sleep(retry_delay)
        
        print("[NTP] All attempts failed")
        return False

    def _auto_rtc_location_sync(self, utc_offset_seconds=0):
        try:
            print("[RTC] Syncing DS3231 with timezone offset...")
            
            utc_time = time.time()
            local_time = utc_time + utc_offset_seconds
            local_tuple = time.localtime(local_time)
            
            rtc_manager = RTCManager()
            
            internal_rtc = machine.RTC()
            internal_rtc.datetime((
                local_tuple[0],
                local_tuple[1],
                local_tuple[2],
                local_tuple[6],
                local_tuple[3],
                local_tuple[4],
                local_tuple[5],
                0
            ))
            
            rtc_manager.write_to_ds3231()
            
            print(f"[RTC] DS3231 synced: {rtc_manager.get_iso_timestamp()}")
            return True
            
        except Exception as e:
            print(f"[RTC] Sync failed: {e}")
            return False


    def run(self):
        settings_before = load_settings()
        ssid = settings_before.get("wifi_ssid")
        password = settings_before.get("wifi_password")
        
        set_wifi_status("testing")
        
        if self.connect_wifi(ssid, password):
            set_wifi_status("ok")
            
            ntp_success = self.sync_ntp_time()
            if not ntp_success:
                print("[COMMISSIONING] WARNING: NTP sync failed")
            
            utc_offset = self.get_timezone_offset()
            print("[COMMISSIONING] NOTICE: utc_offset -", utc_offset)
            self._auto_rtc_location_sync(utc_offset)
            
            print("[COMMISSIONING] WiFi+Time OK")
            mark_ap_initialized(False)
            
            while True:
                time.sleep(1)

        set_wifi_status("fail")
        print("[COMMISSIONING] Connection failed, waiting 3 minutes...")
        
        wait_start = time.time()
        while time.time() - wait_start < 180:
            time.sleep(1)
            settings_now = load_settings()
            if (settings_now.get("wifi_ssid") != ssid or 
                settings_now.get("wifi_password") != password):
                print("[COMMISSIONING] New WiFi settings detected")
                return self.next("configuration")
        
        print("[COMMISSIONING] Timeout, shutting down")
        return machine.deepsleep()
