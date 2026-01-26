# Sparrow IoT Backend

FastAPI backend for the Sparrow IoT Platform with real-time monitoring capabilities.

## Tech Stack

- **FastAPI 0.128** - Async Python web framework
- **Tortoise ORM 0.25** - Async ORM for PostgreSQL
- **PostgreSQL 16** - Primary database
- **aiomqtt 2.5** - MQTT client for device communication
- **WebSockets** - Real-time data streaming
- **JWT + bcrypt** - Secure authentication

## Quick Start

```bash
# Install dependencies
poetry install

# Configure environment
cp .env.sample .env

# Run development server
poetry run uvicorn app.main:app --reload --port 8000
```

Server: http://localhost:8000
API Docs: http://localhost:8000/docs

## Project Structure

```
backend/
├── app/
│   ├── api/                 # REST endpoints
│   │   ├── auth.py          # Login, register, me
│   │   ├── devices.py       # Device CRUD
│   │   ├── sensors.py       # Sensor management
│   │   ├── readings.py      # Historical data
│   │   ├── users.py         # Admin user management
│   │   └── notifications.py # User notifications
│   ├── models/              # Database models
│   │   ├── users.py         # User with roles
│   │   ├── devices.py       # Device with online tracking
│   │   ├── sensors.py       # Sensor with thresholds
│   │   ├── readings.py      # Sensor readings
│   │   └── notifications.py # Notifications
│   ├── schemas/             # Pydantic schemas
│   ├── services/            # Business logic
│   ├── mqtt/                # MQTT integration
│   │   ├── client.py        # Connection management
│   │   ├── handlers.py      # Message processing
│   │   └── config.py        # Sensor configurations
│   ├── websockets/          # Real-time
│   │   ├── manager.py       # Client management
│   │   └── router.py        # WS endpoint
│   ├── tasks/               # Background jobs
│   │   └── offline_checker.py
│   ├── dependencies/        # FastAPI dependencies
│   ├── utils/               # Utilities
│   ├── main.py              # App entry point
│   ├── config.py            # Settings
│   └── state.py             # Global state
└── tests/
    ├── conftest.py          # Test fixtures
    ├── factories.py         # Test factories
    ├── test_auth.py         # Auth tests
    ├── test_devices.py      # Device tests
    ├── test_mqtt.py         # MQTT tests
    ├── test_notifications.py # Notification tests
    ├── test_readings.py     # Readings tests
    ├── test_sensors.py      # Sensor tests
    └── test_users.py        # User tests
```

## Environment Variables

```env
# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=iot_user
POSTGRES_PASSWORD=your_password
POSTGRES_DB=iot_db

# Authentication
SECRET_KEY=your_32_char_secret_key

# MQTT
HIVEMQ_BROKER=broker.hivemq.com
HIVEMQ_PORT=1883
HIVEMQ_USER=mqtt_user
HIVEMQ_PASSWORD=mqtt_password
MQTT_TOPIC_PREFIX=sparrow/devices

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=app_password
```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register user |
| POST | `/auth/login` | Get JWT token |
| GET | `/auth/me` | Current user info |

### Devices
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/devices` | List user's devices |
| POST | `/devices` | Claim device by ID |
| GET | `/devices/{id}` | Get device details |
| PATCH | `/devices/{id}` | Update device |
| DELETE | `/devices/{id}` | Delete device |

### Sensors
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/sensors/device/{id}` | List device sensors |
| GET | `/sensors/{id}` | Get sensor details |
| PUT | `/sensors/{id}` | Update sensor |
| DELETE | `/sensors/{id}` | Delete sensor |

### Readings
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/readings/sensor/{id}` | Get readings |

Query params: `?start=2025-01-01&end=2025-01-31&limit=100`

### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/notifications` | List notifications |
| POST | `/notifications/{id}/read` | Mark as read |
| DELETE | `/notifications/{id}` | Delete |

### Admin (requires admin role)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | List all users |
| GET | `/users/{id}` | Get user |
| DELETE | `/users/{id}` | Delete user |

## MQTT Integration

### Topic Structure
```
{MQTT_TOPIC_PREFIX}/{device_id}/sensors
```

### Message Format
```json
{
  "temperature": 25.5,
  "humidity": 60.2,
  "mq5_analog": 150,
  "mq9_analog": 200
}
```

### Auto-Registration
New devices are automatically registered when they first send data via MQTT. The device is assigned to a system user until claimed by a real user.

## WebSocket

Connect for real-time sensor updates:

```python
import websockets
import json

async with websockets.connect("ws://localhost:8000/ws/123") as ws:
    async for message in ws:
        data = json.loads(message)
        print(f"{data['sensor_type']}: {data['value']}")
```

## Background Tasks

### Offline Checker
Runs every 60 seconds to:
- Check `last_seen` against `offline_timeout`
- Update `is_online` status
- Send notifications for newly offline devices

## Database Models

### User
- `id`, `email`, `name`, `password_hash`
- `role` (user/admin)
- `created_at`

### Device
- `id`, `name`, `location`, `owner_id`
- `is_online`, `last_seen`, `offline_timeout`
- `alerts_enabled`, `email_notifications`

### Sensor
- `id`, `device_id`, `name`, `type`, `unit`
- `current_value`, `min_value`, `max_value`
- `status` (normal/warning/critical)
- `enabled`, `last_updated`

### SensorReading
- `id`, `sensor_id`, `value`, `timestamp`

## Testing

```bash
# Run all tests
poetry run pytest

# With coverage
poetry run pytest --cov=app

# Verbose output
poetry run pytest -v
```

## Sensor Configuration

Defined in `app/mqtt/config.py`:

| Type | Name | Sensor | Unit |
|------|------|--------|------|
| `temperature` | Temperature | DHT22 | °C |
| `humidity` | Humidity | DHT22 | % |
| `mq5_analog` | Gas (LPG) | MQ-5 | ppm |
| `mq9_analog` | Gas (CO) | MQ-9 | ppm |
