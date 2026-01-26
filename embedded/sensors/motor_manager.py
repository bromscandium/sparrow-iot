from machine import Pin, PWM

class MotorManager:
    def __init__(self):
        self.motor1_a = PWM(Pin(8))
        self.motor1_b = PWM(Pin(9))
        self.motor1_a.freq(1000)
        self.motor1_b.freq(1000)
        self.current_speed = 0
        
    def set_speed(self, speed):
        self.current_speed = speed
        
        if speed > 0:
            duty = int(speed * 655.35)
            self.motor1_a.duty_u16(duty)
            self.motor1_b.duty_u16(0)
        else:
            self.motor1_a.duty_u16(0)
            self.motor1_b.duty_u16(0)
    
    def update_by_temperature(self, temperature):
        if 20 <= temperature <= 25:
            speed = 0
        elif 25 < temperature <= 30:
            speed = 50
        elif 30 < temperature <= 35:
            speed = 75
        else:
            speed = 100
        
        if speed != self.current_speed:
            print(f"[MOTOR] Temperature {temperature}°C → Speed {speed}%")
            self.set_speed(speed)
        
        return speed
    
    def stop(self):
        print("[MOTOR] Stopping motor...")
        self.motor1_a.duty_u16(0)
        self.motor1_b.duty_u16(0)
        self.motor1_a.deinit()
        self.motor1_b.deinit()

        Pin(8, Pin.OUT).value(0)
        Pin(9, Pin.OUT).value(0)
        print("[MOTOR] Motor stopped and pins reset")

_motor_manager = None

def get_motor_manager():
    global _motor_manager
    if _motor_manager is None:
        _motor_manager = MotorManager()
    return _motor_manager
