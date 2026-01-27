# Sparrow IoT Embedded Firmware

MicroPython firmware for Raspberry Pi Pico W with environmental monitoring sensors.

## Hardware Requirements

### Microcontroller
- **Raspberry Pi Pico W** (with WiFi)

### Sensors
| Sensor | Purpose | Interface |
|--------|---------|-----------|
| DHT22 | Temperature & Humidity | Digital (GPIO 16) |
| MQ-5 | LPG/Gas Detection | Analog (ADC0 - GPIO 26) + Digital (GPIO 28) |
| MQ-9 | Carbon Monoxide Detection | Analog (ADC1 - GPIO 27) + Digital threshold |
| DS3231 | Real-Time Clock | I2C (SDA: GPIO 2, SCL: GPIO 3) |

### Actuators
| Component | Purpose | Interface |
|-----------|---------|-----------|
| Motor | Temperature-based cooling | PWM (GPIO 8, 9) |
| LED Strip | Status indicators | GPIO (various) |
| Button | User input / Reset | GPIO 20 (interrupt) |

## Wiring Diagram

```
Pico W
┌────────────────────┐
│              GPIO16├──── DHT22 Data
│              GPIO26├──── MQ-5 Analog Out
│              GPIO28├──── MQ-5 Digital Out
│              GPIO27├──── MQ-9 Analog Out
│               GPIO2├──── DS3231 SDA
│               GPIO3├──── DS3231 SCL
│               GPIO8├──── Motor IN1
│               GPIO9├──── Motor IN2
│              GPIO20├──── Button
│                 GND├──── Common Ground
│                3V3 ├──── Sensor VCC (3.3V)
│                VBUS├──── Motor/5V Components
└────────────────────┘
```

## Software Architecture

### Finite State Machine (FSM)

The firmware uses a state machine for robust operation:

```
┌──────────┐
│   INIT   │
└────┬─────┘
     ▼
┌──────────────┐     ┌──────────────┐
│CONFIGURATION │────▶│CONNECT_NETWORK│
└──────────────┘     └──────┬───────┘
                            ▼
                    ┌──────────────┐
                    │COMMISSIONING │
                    └──────┬───────┘
                           ▼
    ┌──────────────────────────────────────┐
    │              OPERATION               │◀─┐
    │  (read sensors, update LEDs/motor)   │  │
    └──────────────────┬───────────────────┘  │
                       │ every 5 readings     │
                       ▼                      │
                ┌──────────────┐              │
                │ PUBLISH_DATA │──────────────┘
                │   (MQTT)     │
                └──────────────┘
                       │
                       ▼
                ┌──────────────┐
                │    SLEEP     │
                └──────────────┘

Additional states: DIAGNOSTICS, ERROR, FACTORY_RESET
```

### State Descriptions

| State | Description |
|-------|-------------|
| `init` | Load settings, initialize RTC and peripherals |
| `configuration` | Web server mode for WiFi/MQTT setup |
| `connect_network` | Establish WiFi connection |
| `commissioning` | Verify device readiness |
| `operation` | Main loop: read sensors, update actuators |
| `publish_data` | Send buffered data via MQTT |
| `sleep` | Deep sleep between cycles |
| `diagnostics` | Self-test mode |
| `error` | Error handling and recovery |
| `factory_reset` | Clear all configuration |

## File Structure

```
embedded/
├── main.py                 # FSM creation and startup
├── fsm.py                  # Finite State Machine implementation
├── boot.py                 # WiFi/settings initialization
├── run.py                  # Entry point
├── device.py               # Device metadata
├── settings.py             # Settings save/load utilities
├── settings.json           # Configuration file
├── measurements.json       # Local sensor data buffer
│
├── sensors/
│   ├── sensors_manager.py  # Main sensor orchestration
│   ├── dht_22.py           # DHT22 driver
│   ├── ds3231.py           # RTC driver wrapper
│   ├── gas_sensors.py      # MQ-5 & MQ-9 handlers
│   ├── led_manager.py      # LED status control
│   └── motor_manager.py    # Motor speed control
│
├── states/
│   ├── init.py             # Initialization state
│   ├── configuration.py    # WiFi/MQTT config mode
│   ├── commissioning.py    # Device commissioning
│   ├── connect_network.py  # Network connection
│   ├── operation.py        # Main operation loop
│   ├── publish_data.py     # MQTT publish
│   ├── sleep.py            # Deep sleep
│   ├── diagnostics.py      # Self-diagnostics
│   ├── error.py            # Error handling
│   └── factory_reset.py    # Factory reset
│
├── webapp/
│   ├── app.py              # Microdot web server
│   ├── auth.py             # Basic authentication
│   ├── routing.py          # Web routes
│   ├── pages/              # HTML pages
│   ├── templates/          # Jinja templates
│   └── static/             # CSS, icons
│
└── lib/
    ├── microdot.py         # Lightweight web framework
    ├── umqtt/
    │   └── simple.py       # MQTT client
    └── ds_3231_gen.py      # DS3231 RTC driver
```

## Configuration

### settings.json

```json
{
  "wifi_ssid": "your_wifi_network",
  "wifi_password": "your_wifi_password",
  "mqtt_server": "broker.hivemq.com",
  "mqtt_port": 1883,
  "mqtt_user": "mqtt_username",
  "mqtt_password": "mqtt_password",
  "mqtt_ssl": false,
  "mqtt_cert": null
}
```

### Configuration Web UI

When in configuration mode, the device hosts a web server at `192.168.4.1`:

1. Connect to the device's WiFi AP
2. Open browser to `http://192.168.4.1`
3. Enter WiFi and MQTT credentials
4. Save and reboot

## Installation

### 1. Flash MicroPython

Download MicroPython for Pico W from [micropython.org](https://micropython.org/download/RPI_PICO_W/).

Hold BOOTSEL button, connect USB, drag `.uf2` file to the drive.

### 2. Upload Firmware

Using Thonny or mpremote:

```bash
# Using mpremote
mpremote connect /dev/ttyACM0 cp -r . :
```

Or use Thonny IDE:
1. Open Thonny
2. Select Raspberry Pi Pico as interpreter
3. Upload all files to device

### 3. Initial Configuration

On first boot:
1. Device enters configuration mode
2. Connect to `Sparrow-XXXX` WiFi network
3. Configure WiFi and MQTT settings via web UI
4. Device reboots and connects to your network

## Operation

### Sensor Reading Cycle

1. Read DHT22 (temperature + humidity)
2. Read MQ-5 and MQ-9 analog values
3. Calculate sensor status (good/warning/critical)
4. Update LED indicators
5. Adjust motor speed based on temperature
6. Store reading in local buffer
7. Every 5 readings: publish to MQTT

### LED Status Indicators

| Color | Status |
|-------|--------|
| Green | Good - all values in safe range |
| Yellow | Warning - approaching thresholds |
| Red | Critical - threshold exceeded |

### Motor Control

Motor speed varies with temperature:
- Low temperature: slow/off
- High temperature: faster (cooling)

### Data Format

Measurements stored in `measurements.json`:

```json
[
  {
    "timestamp": "2026-01-27T10:30:00",
    "temperature": 24.5,
    "humidity": 55.2,
    "mq5_analog": 1500,
    "mq9_analog": 800,
    "led_status": "green"
  }
]
```

### MQTT Publishing

Topic: `{prefix}/{device_id}/sensors`

Message (JSON array of buffered readings):
```json
[
  {"temperature": 24.5, "humidity": 55.2, "mq5_analog": 1500, "mq9_analog": 800, "timestamp": "..."},
  {"temperature": 24.6, "humidity": 55.0, "mq5_analog": 1520, "mq9_analog": 810, "timestamp": "..."}
]
```

## Sensor Thresholds

### Temperature (DHT22)
| Status | Range |
|--------|-------|
| Good | 20°C - 25°C |
| Warning | 18°C - 30°C |
| Critical | < 18°C or > 30°C |

### Humidity (DHT22)
| Status | Range |
|--------|-------|
| Good | 40% - 60% |
| Warning | 30% - 70% |
| Critical | < 30% or > 70% |

### MQ-5 (LPG/Gas)
| Status | Range |
|--------|-------|
| Good | 0 - 25,000 ppm |
| Warning | 25,000 - 40,000 ppm |
| Critical | > 40,000 ppm |

### MQ-9 (Carbon Monoxide)
| Status | Range |
|--------|-------|
| Good | 0 - 15,000 ppm |
| Warning | 15,000 - 28,000 ppm |
| Critical | > 28,000 ppm |

## Button Functions

| Action | Function |
|--------|----------|
| Short press | Manual sensor read |
| Long press (5s) | Enter configuration mode |
| Very long press (10s) | Factory reset |

## Error Recovery

The FSM handles errors gracefully:

1. Exception caught in any state
2. Transition to `error` state
3. Emergency shutdown (motor off, LEDs off)
4. Clear measurement buffer
5. Attempt recovery or reboot

## Calibration Notes

### Gas Sensors (MQ-5, MQ-9)

**Important:** Gas sensors require burn-in calibration:

1. Power on in clean, fresh air
2. Wait 24-48 hours for initial burn-in
3. Sensor readings stabilize after warm-up

The analog values are relative and should be calibrated for your environment.

### RTC (DS3231)

The RTC maintains time during power loss. Initial time sync occurs from:
1. Network time (if available)
2. Build time (fallback)

## Troubleshooting

### Device Not Connecting to WiFi
- Check `settings.json` credentials
- Ensure 2.4GHz network (Pico W doesn't support 5GHz)
- Enter configuration mode and re-enter credentials

### MQTT Connection Failed
- Verify broker address and port
- Check username/password
- Ensure broker allows anonymous connections (if not using auth)

### Sensor Readings Invalid
- DHT22: Check wiring, add 10K pull-up resistor if needed
- MQ sensors: Allow 24h burn-in period
- RTC: Check I2C connections, battery installed

### Device Stuck in Error State
- Long-press button for factory reset
- Re-flash firmware if persistent

## Development

### Running Locally

For testing without hardware:
```python
# Mock sensor values in sensors_manager.py
```

### Debugging

Connect via serial (115200 baud):
```bash
screen /dev/ttyACM0 115200
```

Or use Thonny's REPL.

### Modifying States

Add new states in `states/` directory:

```python
# states/my_state.py
async def my_state(fsm):
    # State logic
    fsm.transition_to("next_state")
```

Register in `fsm.py`:
```python
self.states["my_state"] = my_state
```

## Power Consumption

| Mode | Current |
|------|---------|
| Active (WiFi on) | ~100mA |
| Deep sleep | ~1mA |
| Configuration mode | ~80mA |

## License

This firmware is part of the Sparrow IoT Platform.
