import os
import json
from embedded.sensors.ds3231 import RTCManager
from embedded.sensors.led_manager import get_led_manager
from machine import Pin


class State:
    def __init__(self, fsm):
        self.fsm = fsm

    def run(self):
        raise NotImplementedError("run() must be implemented in state class")

    def next(self, state_name):
        self.fsm.change_state(state_name)


class FSM:
    def __init__(self):
        self.states = {}
        self.current_state = None
        self.settings = self.load_settings()

        try:
            self.rtc = RTCManager()
            print("[FSM] RTCManager initialized")
        except Exception as e:
            print("[FSM] RTC initialization error:", e)

    def load_settings(self):
        if "settings.json" not in os.listdir("embedded"):
            return {}

        try:
            with open("embedded/settings.json", "r") as f:
                return json.load(f)
        except:
            return {}

    def add_state(self, name, state_obj):
        self.states[name] = state_obj

    def change_state(self, name):
        print(f"\nSwitching to state: {name}")
        self.current_state = self.states[name]

    def run(self):
        try:
            while True:
                try:
                    self.current_state.run()
                    
                except Exception as e:
                    current_state_name = self.current_state.__class__.__name__
                    
                    print(f"\n[FSM] ⚠ Exception in state '{current_state_name}': {e}")
                    
                    import sys
                    sys.print_exception(e)
                    
                    if current_state_name == "Error":
                        print("[FSM] CRITICAL: Error state itself crashed!")
                        print("[FSM] Initiating emergency shutdown...")
                        self.emergency_shutdown()
                        break
                    
                    print(f"[FSM] Recovering from error → Error state")
                    self.change_state("error")
                    
        except KeyboardInterrupt:
            print("\n[FSM] KeyboardInterrupt detected (Ctrl+C)")
            self.emergency_shutdown()
            
        except Exception as e:
            print(f"\n[FSM] CRITICAL system error: {e}")
            import sys
            sys.print_exception(e)
            self.emergency_shutdown()
    
    def emergency_shutdown(self):
        """Emergency shutdown of all systems on critical error"""
        print("\n" + "="*50)
        print("🛑 EMERGENCY SHUTDOWN INITIATED 🛑")
        print("="*50)
        
        # Stop motor
        try:
            print("[FSM] Emergency motor stop...")
            from machine import PWM
            try:
                motor_a = PWM(Pin(8))
                motor_b = PWM(Pin(9))
                motor_a.duty_u16(0)
                motor_b.duty_u16(0)
                motor_a.deinit()
                motor_b.deinit()
            except:
                pass
            
            Pin(8, Pin.OUT).value(0)
            Pin(9, Pin.OUT).value(0)
            print("[FSM] ✓ Motor stopped successfully")
        except Exception as e:
            print(f"[FSM] ✗ Error during motor stop: {e}")
        
        # Turn off LEDs
        try:
            print("[FSM] Turning off all LEDs...")
            led_manager = get_led_manager()
            led_manager.turn_off_all()
            print("[FSM] ✓ LEDs turned off successfully")
        except Exception as e:
            print(f"[FSM] ✗ Error during LED shutdown: {e}")
        
        # Delete measurements.json file
        try:
            print("[FSM] Deleting measurements.json...")
            import os
            measurements_file = "/embedded/measurements.json"
            
            # Check if file exists
            if "measurements.json" in os.listdir("embedded"):
                os.remove(measurements_file)
                print("[FSM] ✓ measurements.json deleted")
            else:
                print("[FSM] ℹ measurements.json not found")
        except Exception as e:
            print(f"[FSM] ✗ Error deleting measurements.json: {e}")
        
        print("="*50)
        print("System halted. Press RESET to restart.")
        print("="*50)
    
