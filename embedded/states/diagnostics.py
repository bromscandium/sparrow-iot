from embedded.fsm import State
from embedded.sensors.sensors_manager import get_sensors_manager
from embedded.sensors.motor_manager import get_motor_manager
from embedded.sensors.led_manager import get_led_manager
import time


class Diagnostics(State):
    def run(self):
        print("\n" + "="*50)
        print("[DIAGNOSTICS] Starting comprehensive system check...")
        print("="*50)

        sensors_manager = get_sensors_manager()
        motor_manager = get_motor_manager()
        led_manager = get_led_manager()

        diagnostics_ok = True
        errors = []
        warnings = []

        # ========== 1. DHT22 ==========
        print("\n[1/6] Testing DHT22 sensor...")
        dht_ok = False
        temp = None
        hum = None

        if sensors_manager.dht22 is not None:
            try:
                data = sensors_manager.read_dht_safe()
                dht_ok = data["ok"]
                temp = data["temperature"]
                hum = data["humidity"]

                if dht_ok:
                    print(f"  ✓ DHT22 OK: {temp}°C, {hum}%")
                    
                    if temp < -10 or temp > 60:
                        diagnostics_ok = False
                        errors.append(f"Temperature CRITICAL: {temp}°C")
                    elif temp < 5 or temp > 45:
                        warnings.append(f"Temperature unusual: {temp}°C")

                    if hum < 10 or hum > 99:
                        diagnostics_ok = False
                        errors.append(f"Humidity CRITICAL: {hum}%")
                    elif hum < 25 or hum > 85:
                        warnings.append(f"Humidity unusual: {hum}%")
                else:
                    diagnostics_ok = False
                    errors.append("DHT22 read failed")
            except Exception as e:
                diagnostics_ok = False
                errors.append(f"DHT22 exception: {e}")
        else:
            diagnostics_ok = False
            errors.append("DHT22 not initialized")

        # ========== 2. Gas sensors ==========
        print("\n[2/6] Testing gas sensors...")
        try:
            gas_data = sensors_manager.read_gas_sensors()
            
            if gas_data["ok"]:
                mq5_value = gas_data["mq5_analog"]
                mq9_value = gas_data["mq9_analog"]
                
                print(f"  ✓ MQ-5: {mq5_value}")
                print(f"  ✓ MQ-9: {mq9_value}")
                
                if not (0 <= mq5_value <= 65535):
                    diagnostics_ok = False
                    errors.append(f"MQ-5 invalid: {mq5_value}")
                elif mq5_value > 40000:
                    warnings.append(f"⚠ MQ-5 CRITICAL: {mq5_value}")
                elif mq5_value > 25000:
                    warnings.append(f"⚠ MQ-5 WARNING: {mq5_value}")
                    
                if not (0 <= mq9_value <= 65535):
                    diagnostics_ok = False
                    errors.append(f"MQ-9 invalid: {mq9_value}")
                elif mq9_value > 28000:
                    warnings.append(f"⚠ MQ-9 CRITICAL: {mq9_value}")
                elif mq9_value > 15000:
                    warnings.append(f"⚠ MQ-9 WARNING: {mq9_value}")
            else:
                diagnostics_ok = False
                errors.append(f"Gas sensors failed: {gas_data.get('error', 'Unknown')}")
        except Exception as e:
            diagnostics_ok = False
            errors.append(f"Gas sensors exception: {e}")

        # ========== 3. RTC ==========
        print("\n[3/6] Testing RTC...")
        if sensors_manager.rtc:
            try:
                timestamp = sensors_manager.get_iso_timestamp()
                if timestamp:
                    print(f"  ✓ RTC OK: {timestamp}")
                    if timestamp.startswith("2000-") or timestamp.startswith("1970-"):
                        warnings.append("RTC not synced (default time)")
                else:
                    warnings.append("RTC empty timestamp")
            except Exception as e:
                warnings.append(f"RTC error: {e}")
        else:
            warnings.append("RTC not initialized")

        # ========== 4. Button ==========
        print("\n[4/6] Testing Button GP20...")
        if sensors_manager.button_gp20:
            print(f"  ✓ Button OK (pressed {sensors_manager.gp20_count}x)")
        else:
            warnings.append("Button not initialized")

        # ========== 5. LED ==========
        print("\n[5/6] Testing RGB LEDs...")
        try:
            for color_name, color_code in [('RED', 'red'), ('GREEN', 'green'), ('BLUE', 'blue')]:
                print(f"  - All LEDs → {color_name}...")
                led_manager._set_color(led_manager.temperature_led, color_code)
                led_manager._set_color(led_manager.humidity_led, color_code)
                led_manager._set_color(led_manager.mq5_led, color_code)
                led_manager._set_color(led_manager.mq9_led, color_code)
                time.sleep(0.7)
            
            led_manager.set_all_normal()
            print("  ✓ LED test complete")
        except Exception as e:
            warnings.append(f"LED test failed: {e}")

        # ========== 6. Motor ==========
        print("\n[6/6] Testing motor...")
        try:
            for speed in [30, 60, 90]:
                print(f"  - Motor: {speed}%...")
                motor_manager.set_speed(speed)
                time.sleep(1.5)
            
            motor_manager.stop()
            print("  ✓ Motor test complete")
        except Exception as e:
            warnings.append(f"Motor test failed: {e}")
            try:
                motor_manager.stop()
            except:
                pass

        # ========== Summary ==========
        print("\n" + "="*50)
        print("[DIAGNOSTICS] System Check Summary")
        print("="*50)

        if warnings:
            print(f"\n⚠ WARNINGS ({len(warnings)}):")
            for i, warn in enumerate(warnings, 1):
                print(f"  {i}. {warn}")

        if errors:
            print(f"\n✗ ERRORS ({len(errors)}):")
            for i, err in enumerate(errors, 1):
                print(f"  {i}. {err}")
            print("\n[DIAGNOSTICS] → Error state")
            return self.next("error")
        else:
            if warnings:
                print(f"\n✓ Critical systems OK ({len(warnings)} warnings)")
            else:
                print("\n✓✓✓ ALL SYSTEMS NOMINAL ✓✓✓")
            
            print("\n[DIAGNOSTICS] → Operation in 2s...")
            time.sleep(2)
            return self.next("operation")
