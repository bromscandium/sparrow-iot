from embedded.fsm import State
from embedded.sensors.sensors_manager import get_sensors_manager
from embedded.sensors.motor_manager import get_motor_manager
from embedded.sensors.led_manager import get_led_manager
import time


class Error(State):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.entry_time = None
        self.initial_button_count = None
        self.blink_state = False
        self.error_logged = False

    def run(self):
        sensors_manager = get_sensors_manager()
        motor_manager = get_motor_manager()
        led_manager = get_led_manager() 

        # ========== First entry into error state ==========
        if self.entry_time is None:
            self.entry_time = time.time()
            self.initial_button_count = sensors_manager.gp20_count
            
            print("\n" + "="*50)
            print("⚠⚠⚠  ERROR STATE ACTIVATED  ⚠⚠⚠")
            print("="*50)
            print("[ERROR] System detected critical issues")
            print("[ERROR] Motor stopped for safety")
            print("[ERROR] Press GP20 button to retry diagnostics")
            print("="*50 + "\n")
            
            # Stop motor for safety
            try:
                motor_manager.stop()
                print("[ERROR] ✓ Motor stopped")
            except Exception as e:
                print(f"[ERROR] Failed to stop motor: {e}")
            
            # Initial visual alert: 3 fast red flashes on all LEDs
            print("[ERROR] Visual alert: 3 red flashes on all LEDs...")
            for _ in range(3):
                led_manager._set_color(led_manager.temperature_led, 'red')
                led_manager._set_color(led_manager.humidity_led, 'red')
                led_manager._set_color(led_manager.mq5_led, 'red')
                led_manager._set_color(led_manager.mq9_led, 'red')
                time.sleep(0.2)
                
                led_manager.turn_off_all()
                time.sleep(0.2)
            
            self.error_logged = True

        # ========== Check for GP20 button press to exit ==========
        current_button_count = sensors_manager.gp20_count
        
        if current_button_count > self.initial_button_count:
            print("\n[ERROR] GP20 button pressed - exiting error state")
            print("[ERROR] Restarting diagnostics...\n")
            
            # Reset state before exiting
            self.entry_time = None
            self.initial_button_count = None
            self.error_logged = False
            
            # Green flash as confirmation
            led_manager.set_all_normal()
            time.sleep(0.5)
            
            return self.next("diagnostics")

        # ========== Continuous red blinking indicator ==========
        now = time.time()
        elapsed = now - self.entry_time
        cycle_time = elapsed % 1.0
        
        # Blink every 1 second (on 0.7s, off 0.3s)
        if cycle_time < 0.7: 
            if not self.blink_state:
                # All 4 LEDs red
                led_manager._set_color(led_manager.temperature_led, 'red')
                led_manager._set_color(led_manager.humidity_led, 'red')
                led_manager._set_color(led_manager.mq5_led, 'red')
                led_manager._set_color(led_manager.mq9_led, 'red')
                self.blink_state = True
        else:
            if self.blink_state:
                led_manager.turn_off_all()
                self.blink_state = False
        
        # Reminder every 10 seconds
        if int(elapsed) > 0 and int(elapsed) % 10 == 0 and cycle_time < 0.1:
            print(f"[ERROR] Still in error state ({int(elapsed)}s) - Press GP20 to retry")
        
        # Small delay to reduce CPU load
        time.sleep(0.1)
        
