from embedded.lib.ds_3231_gen import DS3231
import machine
from machine import I2C, Pin


class RTCManager:
    def __init__(self, i2c_id=1, sda=2, scl=3):
        self.i2c = I2C(i2c_id, sda=Pin(sda), scl=Pin(scl))
        self.rtc_ext = DS3231(self.i2c)
        self.rtc_int = machine.RTC()


    def read_from_ds3231(self):
        """Reads time from DS3231 and returns datetime tuple."""
        return self.rtc_ext.get_time()  # (YYYY, MM, DD, hh, mm, ss, wday, yday)


    def write_to_ds3231(self):
        """Copies internal Pico time to external DS3231."""
        dt = self.rtc_int.datetime()
        # dt = (year, month, day, weekday, hour, minute, second, subseconds)

        y, m, d, wd, hh, mm, ss = dt[0], dt[1], dt[2], dt[3], dt[4], dt[5], dt[6]

        self.rtc_ext.set_time((y, m, d, hh, mm, ss, wd, 0))
        print("[RTC] External DS3231 module synchronized.")


    def sync_from_ntp(self):
        """Sets internal Pico time via NTP."""
        try:
            import ntptime
            ntptime.settime()
            print("[RTC] Internal RTC synchronized with NTP.")
        except Exception as e:
            print("[RTC] NTP synchronization error:", e)


    def sync_from_ds3231(self):
        """Sets internal RTC from DS3231."""
        t = self.read_from_ds3231()
        # (YYYY, MM, DD, hh, mm, ss, wday, yday)
        y, m, d, hh, mm, ss, wd, _ = t

        self.rtc_int.datetime((y, m, d, wd, hh, mm, ss, 0))
        print("[RTC] Internal RTC updated from DS3231.")


    def full_sync(self):
        self.sync_from_ntp()
        self.write_to_ds3231()
        print("[RTC] Full synchronization completed.")

    def get_iso_timestamp(self):
        """ISO 8601 из DS3231"""
        t = self.read_from_ds3231()  # (YYYY, MM, DD, hh, mm, ss, wday, yday)
        return f"{t[0]:04d}-{t[1]:02d}-{t[2]:02d}T{t[3]:02d}:{t[4]:02d}:{t[5]:02d}"