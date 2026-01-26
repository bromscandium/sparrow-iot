from embedded.fsm import State
import os
import machine
from machine import I2C, Pin

class FactoryReset(State):
    
    def reset_sensors(self):
        print("[FACTORY RESET] Resetting sensors...")
        
        try:
            from embedded.lib.ds_3231_gen import DS3231
            
            i2c = I2C(1, sda=Pin(2), scl=Pin(3))
            rtc_ext = DS3231(i2c)
            rtc_int = machine.RTC()
            
            year = 2026
            month = 1
            day = 19
            hour = 23
            minute = 44
            second = 0
            weekday = 0
            
            rtc_int.datetime((year, month, day, weekday, hour, minute, second, 0))
            dt = rtc_int.datetime()
            rtc_ext.set_time((dt[0], dt[1], dt[2], dt[4], dt[5], dt[6], dt[3], 0))
            
            t = rtc_ext.get_time()
            print(f"[FACTORY RESET] ✓ DS3231: {t[0]}-{t[1]:02d}-{t[2]:02d} {t[3]:02d}:{t[4]:02d}:{t[5]:02d}")
            
        except Exception as e:
            print(f"[FACTORY RESET] ✗ DS3231 error: {e}")
    
    def run(self):
        print("[FACTORY RESET] Performing device factory reset...")

        try:
            if "settings.json" in os.listdir():
                os.remove("settings.json")
                print("[FACTORY RESET] ✓ settings.json deleted")
        except Exception as e:
            print(f"[FACTORY RESET] ✗ Settings deletion error: {e}")
        
        try:
            if "measurements.json" in os.listdir("/embedded"):
                os.remove("/embedded/measurements.json")
                print("[FACTORY RESET] ✓ measurements.json deleted")
        except Exception as e:
            print(f"[FACTORY RESET] ✗ Measurements deletion error: {e}")

        self.reset_sensors()

        print("[FACTORY RESET] Reset completed → Init")
        self.next("init")
