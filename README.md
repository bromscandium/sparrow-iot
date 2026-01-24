# Sparrow IoT Platform

A full-stack IoT monitoring platform for managing devices and sensors with real-time data visualization.

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Backend** | FastAPI 0.128, Tortoise ORM, PostgreSQL 16 |
| **Frontend** | Next.js 16, React 19, Material UI 7, Redux Toolkit |
| **Real-time** | WebSockets, MQTT (HiveMQ) |
| **Auth** | JWT with bcrypt password hashing |
| **Charts** | Recharts |
| **Container** | Docker Compose |

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local development)
- Python 3.11+ (for local development)

### Setup

```bash
# Clone repository
git clone https://github.com/your-repo/IoT-Projekt-2025.git
cd IoT-Projekt-2025

# Copy environment files
cp .env.example .env
cp frontend/.env.sample frontend/.env

# Start all services
docker compose up --build
```

### Access Points
| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |

### Development Mode (Hot Reload)
```bash
docker compose watch
```

## Project Structure

```
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/             # REST endpoints
│   │   ├── models/          # Tortoise ORM models
│   │   ├── schemas/         # Pydantic validation
│   │   ├── services/        # Business logic
│   │   ├── mqtt/            # MQTT integration
│   │   ├── websockets/      # Real-time updates
│   │   └── tasks/           # Background jobs
│   └── tests/               # pytest tests
├── frontend/                # Next.js frontend
│   └── src/
│       ├── app/             # App Router pages
│       ├── components/      # React components
│       ├── libs/redux/      # State management
│       ├── api/             # API client
│       └── interfaces/      # TypeScript types
├── embedded/                # ESP32/Arduino code
└── docker-compose.yml
```

## Features

### User Dashboard
- Real-time sensor monitoring with live charts
- Device claiming by ID
- Configurable alerts and thresholds
- Email notifications for critical events
- Sensor calibration settings

### Admin Panel
- User management
- Device overview across all users
- Sensor configuration
- System statistics

### IoT Integration
- Auto-registration via MQTT
- Offline detection with configurable timeout
- Multiple sensor types (temperature, humidity, gas)
- Historical data with time-range queries

## API Overview

### Authentication
```
POST /auth/register    # Register user
POST /auth/login       # Get JWT token
GET  /auth/me          # Current user info
```

### Devices
```
GET    /devices        # List user's devices
POST   /devices        # Claim device by ID
GET    /devices/{id}   # Device details
PATCH  /devices/{id}   # Update settings
DELETE /devices/{id}   # Remove device
```

### Sensors
```
GET /sensors/device/{id}   # List device sensors
GET /sensors/{id}          # Sensor details
PUT /sensors/{id}          # Update thresholds
```

### Real-time
```
WS /ws/{device_id}     # WebSocket for live updates
```

## Environment Variables

### Root `.env`
```env
# Ports
BACKEND_PORT=8000
FRONTEND_PORT=3000
POSTGRES_PORT=5432

# Database
POSTGRES_USER=iot_user
POSTGRES_PASSWORD=your_password
POSTGRES_DB=iot_db

# Auth
SECRET_KEY=your_32_char_secret

# MQTT
HIVEMQ_BROKER=broker.hivemq.com
HIVEMQ_PORT=1883
MQTT_TOPIC_PREFIX=sparrow/devices
```

### Frontend `.env`
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
API_URL=http://backend:8000
```

## Sensor Types

| Type | Sensor | Unit | Description |
|------|--------|------|-------------|
| `temperature` | DHT22 | °C | Temperature sensor |
| `humidity` | DHT22 | % | Humidity sensor |
| `mq5_analog` | MQ-5 | ppm | LPG/Natural gas |
| `mq9_analog` | MQ-9 | ppm | CO/Combustible gas |

> Gas sensors require 24-48 hours of calibration in fresh air for accurate readings.

## Contributors

- bromscandium
- NikStor03
- 3ryoner
- Vlllddsss
