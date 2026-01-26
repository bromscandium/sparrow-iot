class Device:
    def __init__(self):
        self.error_code = 0  # 0 = OK
        self.led = Pin(18, Pin.OUT)

    def set_error(self, code):
        self.error_code = code

    def blink_error(self):
        for i in range(self.error_code):
            self.led.on()
            time.sleep_ms(200)
            self.led.off()
            time.sleep_ms(200)
        self.led.off()
