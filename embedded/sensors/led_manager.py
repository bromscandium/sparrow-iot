from machine import Pin, PWM


class LEDManager:    
    def __init__(self):
        self.mq9_led = {
            'r': PWM(Pin(15)),
            'g': PWM(Pin(13)),
            'b': PWM(Pin(14))
        }
        
        self.mq5_led = {
            'r': PWM(Pin(12)),
            'g': PWM(Pin(11)),
            'b': PWM(Pin(10))
        }
        
        self.humidity_led = {
            'r': PWM(Pin(18)),
            'g': PWM(Pin(0)),
            'b': PWM(Pin(19))
        }
        
        self.temperature_led = {
            'r': PWM(Pin(22)),
            'g': PWM(Pin(21)),
            'b': PWM(Pin(1))
        }
        
        # Set the PWM frequency for all LEDs
        for led in [self.mq9_led, self.mq5_led, self.humidity_led, self.temperature_led]:
            led['r'].freq(1000)
            led['g'].freq(1000)
            led['b'].freq(1000)
        
        # Initialization: all LEDs green (normal)
        self.set_all_normal()
        print("[LED] LED Manager initialized - all LEDs set to GREEN (normal)")
    
    def _set_color(self, led, color):
        if color == 'blue':  # Normal
            led['r'].duty_u16(0)
            led['g'].duty_u16(0)
            led['b'].duty_u16(65535)
        elif color == 'green':  # Warning
            led['r'].duty_u16(0)
            led['g'].duty_u16(65535)
            led['b'].duty_u16(0)
        elif color == 'red':  # Critical
            led['r'].duty_u16(65535)
            led['g'].duty_u16(0)
            led['b'].duty_u16(0)
        elif color == 'off':
            led['r'].duty_u16(0)
            led['g'].duty_u16(0)
            led['b'].duty_u16(0)
    
    def set_all_normal(self):
        """Set normal state of all LEDs"""
        self._set_color(self.temperature_led, 'green')
        self._set_color(self.humidity_led, 'green')
        self._set_color(self.mq5_led, 'green')
        self._set_color(self.mq9_led, 'green')
    
    def update_temperature_status(self, temperature):
        """
        Update temperature LED
        normal = 20-25°C → green
        warning = 18-20°C or 25-30°C → blue
        critical = <18°C or >30°C → red
        """
        if 20 <= temperature <= 25:
            self._set_color(self.temperature_led, 'green')
            return 'normal'
        elif (18 <= temperature < 20) or (25 < temperature <= 30):
            self._set_color(self.temperature_led, 'blue')
            return 'warning'
        else:
            self._set_color(self.temperature_led, 'red')
            return 'critical'
    
    def update_humidity_status(self, humidity):
        """
        Update humidity LED
        normal = 40-60% → green
        warning = 30-40% or 60-70% → blue
        critical = <30% or >70% → red
        """
        if 40 <= humidity <= 60:
            self._set_color(self.humidity_led, 'green')
            return 'normal'
        elif (30 <= humidity < 40) or (60 < humidity <= 70):
            self._set_color(self.humidity_led, 'blue')
            return 'warning'
        else:
            self._set_color(self.humidity_led, 'red')
            return 'critical'
    
    def update_mq5_status(self, mq5_value):
        """
        Update LED MQ-5
        normal < 25000 → green
        warning = 25000-40000 → blue
        critical > 40000 → red
        """
        if mq5_value < 25000:
            self._set_color(self.mq5_led, 'green')
            return 'normal'
        elif 25000 <= mq5_value <= 40000:
            self._set_color(self.mq5_led, 'blue')
            return 'warning'
        else:
            self._set_color(self.mq5_led, 'red')
            return 'critical'
    
    def update_mq9_status(self, mq9_value):
        """
        Update LED MQ-9
        normal < 15000 → green
        warning = 15000-28000 → blue
        critical > 28000 → red
        """
        if mq9_value < 15000:
            self._set_color(self.mq9_led, 'green')
            return 'normal'
        elif 15000 <= mq9_value <= 28000:
            self._set_color(self.mq9_led, 'blue')
            return 'warning'
        else:
            self._set_color(self.mq9_led, 'red')
            return 'critical'
    
    def update_all(self, temperature, humidity, mq5_value, mq9_value):
        temp_status = self.update_temperature_status(temperature)
        hum_status = self.update_humidity_status(humidity)
        mq5_status = self.update_mq5_status(mq5_value)
        mq9_status = self.update_mq9_status(mq9_value)
        
        return {
            'temperature': temp_status,
            'humidity': hum_status,
            'mq5': mq5_status,
            'mq9': mq9_status
        }
    
    def turn_off_all(self):
        self._set_color(self.temperature_led, 'off')
        self._set_color(self.humidity_led, 'off')
        self._set_color(self.mq5_led, 'off')
        self._set_color(self.mq9_led, 'off')
        print("[LED] All LEDs turned OFF")


_led_manager = None

def get_led_manager():
    global _led_manager
    if _led_manager is None:
        _led_manager = LEDManager()
    return _led_manager
