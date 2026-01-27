# Sparrow IoT Platform

A full-stack IoT monitoring platform for managing ESP32/Raspberry Pi Pico devices with real-time sensor data visualization, threshold alerts, and cloud synchronization.

## Overview

Sparrow IoT Platform provides end-to-end IoT device management with:

- **Real-time monitoring** of temperature, humidity, and gas sensors
- **Automatic device registration** when devices first connect via MQTT
- **Threshold-based alerts** with email notifications
- **WebSocket live updates** for instant dashboard refresh
- **Role-based access control** (admin/user)
- **Local data buffering** on embedded devices for offline resilience

## Architecture

```
┌─────────────────┐     MQTT      ┌─────────────────┐     REST/WS     ┌─────────────────┐
│   Pico W        │──────────────▶│   Backend       │◀───────────────▶│   Frontend      │
│   (MicroPython) │               │   (FastAPI)     │                 │   (Next.js)     │
└─────────────────┘               └────────┬────────┘                 └─────────────────┘
                                           │
                                           ▼
                                  ┌─────────────────┐
                                  │   PostgreSQL    │
                                  └─────────────────┘
```

## Technology Stack

| Component | Technology |
|-----------|------------|
| Backend | FastAPI 0.128, Tortoise ORM 0.25, PostgreSQL 16, aiomqtt 2.5 |
| Frontend | Next.js 16, React 19, MUI 7, Redux Toolkit 2.11, Recharts 3.6 |
| Embedded | MicroPython, Microdot, umqtt |
| Infrastructure | Docker, Docker Compose, GitLab CI/CD |
| Message Broker | HiveMQ (MQTT) |

## Project Structure

```
├── backend/                    # FastAPI Python backend
│   ├── app/
│   │   ├── api/               # REST API endpoints
│   │   │   ├── auth.py        # Authentication routes
│   │   │   ├── devices.py     # Device CRUD
│   │   │   ├── sensors.py     # Sensor management
│   │   │   ├── readings.py    # Historical data
│   │   │   ├── notifications.py
│   │   │   └── users.py       # Admin user management
│   │   ├── models/            # Database models (Tortoise ORM)
│   │   │   ├── users.py
│   │   │   ├── devices.py
│   │   │   ├── sensors.py
│   │   │   ├── readings.py
│   │   │   └── notifications.py
│   │   ├── schemas/           # Pydantic validation
│   │   ├── services/          # Business logic layer
│   │   ├── mqtt/              # MQTT client & handlers
│   │   │   ├── client.py      # Connection & subscription
│   │   │   ├── handlers.py    # Message processing
│   │   │   └── config.py      # Sensor configurations
│   │   ├── websockets/        # Real-time updates
│   │   │   ├── router.py      # WS endpoint with JWT auth
│   │   │   └── manager.py     # Broadcast to clients
│   │   ├── tasks/             # Background jobs
│   │   │   └── offline_checker.py
│   │   ├── dependencies/      # FastAPI dependency injection
│   │   └── utils/             # JWT, password, email utilities
│   └── pyproject.toml
│
├── frontend/                   # Next.js React dashboard
│   ├── src/
│   │   ├── app/               # App Router pages
│   │   │   ├── (public)/      # Login, Register
│   │   │   └── (private)/     # Protected routes
│   │   │       ├── devices/   # Device dashboard
│   │   │       ├── admin/     # Admin panel
│   │   │       └── profile/   # User profile
│   │   ├── components/        # React components
│   │   │   ├── common/        # Shared UI components
│   │   │   └── pages/         # Page-specific components
│   │   ├── api/               # API client functions
│   │   ├── libs/redux/        # State management
│   │   │   └── slices/        # Auth, devices, sensors, etc.
│   │   ├── hooks/             # Custom React hooks
│   │   └── interfaces/        # TypeScript types
│   └── package.json
│
├── embedded/                   # MicroPython firmware (Pico W)
│   ├── states/                # FSM states
│   ├── sensors/               # Sensor drivers
│   ├── webapp/                # Configuration web UI
│   └── settings.json          # Device configuration
│
├── docker-compose.yml          # Service orchestration
└── .gitlab-ci.yml             # CI/CD pipeline
```

## Quick Start

### Prerequisites

- Docker & Docker Compose
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd IoT-Projekt-2025
```

### 2. Configure Environment

Create `.env` files:

**Root `.env`**
```env
BACKEND_PORT=8000
FRONTEND_PORT=3000
POSTGRES_PORT=5432
POSTGRES_USER=iot_user
POSTGRES_PASSWORD=iot_password
POSTGRES_DB=iot_db
HEALTHCHECK_INTERVAL=5s
HEALTHCHECK_TIMEOUT=5s
HEALTHCHECK_RETRIES=5
```

**`backend/.env`**
```env
BACKEND_HOST=0.0.0.0
BACKEND_PORT=8000
FRONTEND_URL=http://localhost:3000

POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_USER=iot_user
POSTGRES_PASSWORD=iot_password
POSTGRES_DB=iot_db

SECRET_KEY=your_32_character_secret_key_here

HIVEMQ_BROKER=broker.hivemq.com
HIVEMQ_PORT=1883
HIVEMQ_USER=mqtt_user
HIVEMQ_PASSWORD=password
MQTT_TOPIC_PREFIX=iot/devices

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM=your_email@gmail.com
```

**`frontend/.env`**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
API_URL=http://backend:8000
```

### 3. Start Services

```bash
# Build and run all services
docker compose up --build

# Or run in development mode with hot reload
docker compose watch
```

### 4. Access the Application

| Service | URL |
|---------|-----|
| Frontend Dashboard | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| API Documentation | http://localhost:8000/docs |

## Database Schema

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    User      │────▶│   Device     │────▶│   Sensor     │────▶│   Reading    │
├──────────────┤     ├──────────────┤     ├──────────────┤     ├──────────────┤
│ id (PK)      │     │ id (PK)      │     │ id (PK)      │     │ id (PK)      │
│ email        │     │ owner_id(FK) │     │ device_id(FK)│     │ sensor_id(FK)│
│ password_hash│     │ name         │     │ name         │     │ value        │
│ name         │     │ location     │     │ type         │     │ raw_payload  │
│ role         │     │ is_online    │     │ unit         │     │ timestamp    │
│ created_at   │     │ offline_time │     │ current_value│     └──────────────┘
└──────────────┘     │ alerts_enabled│    │ status       │
        │            │ email_notif  │     │ enabled      │
        ▼            │ last_seen    │     │ last_updated │
┌──────────────┐     └──────────────┘     └──────────────┘
│ Notification │
├──────────────┤
│ id (PK)      │
│ user_id (FK) │
│ message      │
│ is_read      │
│ created_at   │
└──────────────┘
```

### Model Details

**User**
- `role`: "user" or "admin"
- Password hashed with bcrypt
- Relations: devices (1:N), notifications (1:N)

**Device**
- `offline_timeout`: Minutes before marked offline (default 15)
- `is_online`: Updated by background checker
- Auto-created when first MQTT data received

**Sensor**
- `type`: temperature, humidity, mq5_analog, mq9_analog
- `status`: good, warning, critical (calculated from thresholds)
- Auto-created based on MQTT payload keys

**SensorReading**
- `raw_payload`: Full JSON from MQTT message
- Indexed by (sensor_id, timestamp) for efficient queries

## API Reference

### Authentication

| Endpoint | Method | Rate Limit | Description |
|----------|--------|------------|-------------|
| `/auth/register` | POST | 5/min | Register new user |
| `/auth/login` | POST | 10/min | Get JWT token |
| `/auth/refresh` | POST | 30/min | Refresh token |
| `/auth/logout` | POST | - | Logout |
| `/auth/me` | GET | - | Get current user |

### Devices

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/devices` | GET | List user's devices |
| `/devices` | POST | Create/claim device by ID |
| `/devices/{id}` | GET | Get device details |
| `/devices/{id}` | PUT | Update device settings |
| `/devices/{id}` | DELETE | Delete device |
| `/devices/{id}/control/{actuator}` | POST | Control actuator |

### Sensors

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/sensors/device/{id}` | GET | List device sensors |
| `/sensors/{id}` | GET | Get sensor details |
| `/sensors/device/{id}` | POST | Create sensor |
| `/sensors/{id}` | PUT | Update sensor (thresholds) |
| `/sensors/{id}` | DELETE | Delete sensor |

### Readings

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/readings/sensor/{id}` | GET | Get historical readings |

Query parameters:
- `start`: Start datetime (ISO format)
- `end`: End datetime (ISO format)
- `limit`: Max results (default 100)

### Notifications

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/notifications` | GET | List user's notifications |
| `/notifications/{id}/read` | POST | Mark as read |
| `/notifications/{id}` | DELETE | Delete notification |

### Admin Endpoints (requires admin role)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/users` | GET | List all users |
| `/users/{id}` | GET | Get user details |
| `/users/{id}` | DELETE | Delete user |

### WebSocket

```
WS /ws
```

Authentication (any of):
- Query parameter: `?token=<JWT>`
- Cookie: `ACCESS_TOKEN`
- Header: `Authorization: Bearer <JWT>`

**Server Messages:**
```json
// Initial state
{"type": "snapshot", "data": {...}}

// Sensor update
{"type": "sensor_update", "device": 1, "sensor": "temperature", "value": 25.5, "status": "good"}

// Alert
{"type": "alert", "alert_type": "max_exceeded", "device_id": 1, "device_name": "Room 1", "sensor_type": "temperature", "value": 28.5}

// Pong response
{"type": "pong"}
```

**Client Messages:**
```
ping  →  {"type": "pong"}
```

## MQTT Protocol

### Topic Structure

```
{MQTT_TOPIC_PREFIX}/{device_id}/sensors
```

Example: `iot/devices/57801/sensors`

### Message Format

```json
[
  {
    "temperature": 25.5,
    "humidity": 60.2,
    "mq5_analog": 150,
    "mq9_analog": 200,
    "timestamp": "2026-01-26T16:42:45"
  }
]
```

### Auto-Registration Flow

1. Device sends MQTT data to topic
2. Backend extracts device_id from topic
3. If device doesn't exist: auto-create with system owner
4. Sensors auto-created based on payload keys
5. Device can be claimed by user later via API

### Sensor Configuration

| Sensor | Type | Unit | Good Range | Warning Range |
|--------|------|------|------------|---------------|
| Temperature | DHT22 | °C | 20-25 | 18-30 |
| Humidity | DHT22 | % | 40-60 | 30-70 |
| MQ-5 | Gas (LPG) | ppm | 0-25,000 | 25,000-40,000 |
| MQ-9 | Gas (CO) | ppm | 0-15,000 | 15,000-28,000 |

**Status Calculation:**
- **Good**: Value within good range
- **Warning**: Value within warning range but outside good
- **Critical**: Value exceeds warning thresholds

## Key Features

### Real-time Monitoring
- WebSocket-based live updates
- Recharts line/area visualizations
- Device online/offline status indicators
- Configurable refresh intervals

### Alert System
1. **Threshold-based**: Sensor exceeds min/max values
2. **Device offline**: No data for configured timeout
3. **Actions**:
   - Database notification created
   - Email sent (if enabled)
   - WebSocket broadcast to all clients

### Device Management
- Claim device by entering device ID
- Configure: name, location, offline timeout
- Enable/disable alerts and email notifications
- View all sensors and their status

### Admin Panel
- System-wide statistics
- Manage all users
- View all devices across users
- Direct sensor access

### Background Tasks
- **Offline Checker**: Runs every 60 seconds
  - Checks `is_online=True` devices
  - Compares `last_seen` vs current time
  - Updates status and creates alerts

## Embedded Device

See [embedded/README.md](embedded/README.md) for detailed firmware documentation.

### Quick Overview

- **MCU**: Raspberry Pi Pico W
- **Sensors**: DHT22, MQ-5, MQ-9, DS3231 RTC
- **Architecture**: Finite State Machine (FSM)
- **Features**:
  - Local data buffering (5 readings)
  - Web UI for WiFi/MQTT configuration
  - LED status indicators
  - Temperature-controlled motor

## Development

### Backend Development

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # or .venv\Scripts\activate on Windows
pip install -e ".[dev]"
uvicorn app.main:app --reload
```

### Frontend Development

```bash
cd frontend
bun install
bun dev
```

### Running Tests

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
bun test
```

## CI/CD Pipeline

The project uses GitLab CI for automated deployment.

### Workflow

1. Push to `main` branch triggers deployment
2. SSH connection to deployment server
3. Environment files copied
4. Repository updated
5. Docker containers rebuilt and started

### Required GitLab CI Variables

| Variable | Description |
|----------|-------------|
| `DEPLOY_SSH_KEY` | SSH private key (ed25519) |
| `DEPLOY_HOST` | Server hostname |
| `DEPLOY_USER` | SSH username |
| `DEPLOY_PATH` | Deployment path on server |
| `ROOT_ENV_FILE` | Root .env content |
| `FE_ENV_FILE` | Frontend .env content |
| `BE_ENV_FILE` | Backend .env content |

## Security

### Authentication
- JWT tokens with configurable expiration
- bcrypt password hashing
- Refresh token rotation

### Rate Limiting
- Registration: 5 requests/minute
- Login: 10 requests/minute
- Token refresh: 30 requests/minute

### CORS
- Configured via `FRONTEND_URL` environment variable
- Credentials allowed
- All methods and headers permitted

### Best Practices
- Secrets via environment variables
- Password requirements enforced
- Role-based access control

## Docker Compose Services

| Service | Port | Description |
|---------|------|-------------|
| backend | 8000 | FastAPI application |
| frontend | 3000 | Next.js dashboard |
| postgres | 5432 | PostgreSQL database |

### Volumes
- `postgres_data`: Persistent database storage
- Source code mounted for hot reload

### Health Checks
- PostgreSQL: `pg_isready` command
- Backend depends on healthy database

## Contributors

- bromscandium
- NikStor03
- 3ryoner
- Vlllddsss

## License

This project is proprietary software.
