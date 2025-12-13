from embedded.lib.ds3231_gen import DS3231
import machine
from machine import I2C, Pin


class RTCManager:
    def __init__(self, i2c_id=1, sda=2, scl=3):
        self.i2c = I2C(i2c_id, sda=Pin(sda), scl=Pin(scl))
        self.rtc_ext = DS3231(self.i2c)
        self.rtc_int = machine.RTC()


    def read_from_ds3231(self):
        """Читает время из DS3231 и возвращает datetime tuple."""
        return self.rtc_ext.get_time()  # (YYYY, MM, DD, hh, mm, ss, wday, yday)


    def write_to_ds3231(self):
        """Копирует внутреннее время Pico во внешний DS3231."""
        dt = self.rtc_int.datetime()
        # dt = (year, month, day, weekday, hour, minute, second, subseconds)

        y, m, d, wd, hh, mm, ss = dt[0], dt[1], dt[2], dt[3], dt[4], dt[5], dt[6]

        self.rtc_ext.set_time((y, m, d, hh, mm, ss, wd, 0))
        print("[RTC] Внешний модуль DS3231 синхронизирован.")


    def sync_from_ntp(self):
        """Устанавливает внутреннее время Pico через NTP."""
        try:
            import ntptime
            ntptime.settime()
            print("[RTC] Внутренний RTC синхронизирован с NTP.")
        except Exception as e:
            print("[RTC] Ошибка NTP синхронизации:", e)


    def sync_from_ds3231(self):
        """Устанавливает внутренний RTC из DS3231."""
        t = self.read_from_ds3231()
        # (YYYY, MM, DD, hh, mm, ss, wday, yday)
        y, m, d, hh, mm, ss, wd, _ = t

        self.rtc_int.datetime((y, m, d, wd, hh, mm, ss, 0))
        print("[RTC] Внутренний RTC обновлён из DS3231.")


    def full_sync(self):
        self.sync_from_ntp()
        self.write_to_ds3231()
        print("[RTC] Полная синхронизация завершена.")
