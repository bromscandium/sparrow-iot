# Sparrow IoT Backend

FastAPI backend for IoT device management with real-time monitoring.

## Quick Start

```bash
# Install dependencies
poetry install

# Copy and configure environment
cp .env.sample .env

# Run server
poetry run uvicorn app.main:app --reload
```

Server runs at `http://localhost:8000`

## Environment Variables

```env
# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=iot_user
POSTGRES_PASSWORD=your_password
POSTGRES_DB=iot_db

# Auth
SECRET_KEY=your_32_char_secret_key

# MQTT
HIVEMQ_BROKER=your_broker
HIVEMQ_PORT=1883
HIVEMQ_USER=mqtt_user
HIVEMQ_PASSWORD=mqtt_password
MQTT_TOPIC_PREFIX=iot/devices

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=app_password
SMTP_FROM=your_email@gmail.com
```

## API Endpoints

### Auth
```
POST /auth/register     Register user
POST /auth/login        Login
POST /auth/refresh      Refresh token
POST /auth/logout       Logout
GET  /auth/me           Current user
```

### Devices
```
GET    /devices/              List devices
GET    /devices/{id}          Get device
POST   /devices/              Create device
PUT    /devices/{id}          Update device
DELETE /devices/{id}          Delete device
```

### Sensors
```
GET    /sensors/device/{id}   List sensors for device
GET    /sensors/{id}          Get sensor
POST   /sensors/device/{id}   Create sensor
PUT    /sensors/{id}          Update sensor
DELETE /sensors/{id}          Delete sensor
```

### Readings
```
GET /readings/sensor/{id}     Get sensor history
    ?start=2025-01-01         Filter by date
    ?end=2025-01-31
    ?limit=100
```

### Notifications
```
GET    /notifications/            List notifications
POST   /notifications/            Create notification
POST   /notifications/{id}/read   Mark as read
DELETE /notifications/{id}        Delete notification
```

### WebSocket
```
WS /ws?token={jwt}    Real-time sensor updates
```

## MQTT

Subscribe topic: `{MQTT_TOPIC_PREFIX}/+/sensors`

Expected payload:
```json
[{"temperature": 25.5, "humidity": 60.0}]
```

Devices and sensors are auto-created on first message.

## Alerts

Notifications are sent when sensor values exceed thresholds:
- Email notification (if SMTP configured)
- WebSocket broadcast to frontend
- Stored in database

Configure thresholds via `PUT /sensors/{id}`:
```json
{"min_value": 10, "max_value": 50}
```

## Offline Detection

Devices are marked offline if no data received within `offline_timeout` minutes (default: 15).

Configure via `PUT /devices/{id}`:
```json
{"offline_timeout": 30}
```

## Testing

```bash
poetry run pytest
```

## Project Structure

```
backend/
├── app/
│   ├── api/            Route handlers
│   ├── models/         Database models
│   ├── schemas/        Pydantic schemas
│   ├── services/       Business logic
│   ├── mqtt/           MQTT client
│   ├── websockets/     WebSocket handlers
│   ├── tasks/          Background tasks
│   ├── utils/          Utilities
│   ├── main.py         Entry point
│   └── config.py       Settings
├── tests/              Test files
└── pyproject.toml      Dependencies
```
