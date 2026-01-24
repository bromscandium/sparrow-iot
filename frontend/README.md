# Sparrow IoT Frontend

Next.js dashboard for the Sparrow IoT Platform with real-time sensor monitoring.

## Tech Stack

- **Next.js 16.1** - React framework with App Router
- **React 19.2** - UI library
- **Material UI 7.3** - Component library
- **Redux Toolkit 2.11** - State management
- **Recharts 3.6** - Data visualization
- **TypeScript 5.9** - Type safety

## Quick Start

```bash
cd frontend

# Install dependencies
bun install

# Configure environment
cp .env.sample .env

# Run development server
bun run dev
```

Open http://localhost:3000

## Docker

```bash
# Run with Docker Compose (from root)
docker compose up frontend

# Or standalone
docker build -t sparrow-frontend .
docker run -p 3000:3000 sparrow-frontend
```

Uses `oven/bun:latest` image with hot-reload enabled.

## Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start development server |
| `bun run build` | Build for production |
| `bun run start` | Start production server |
| `bun run lint` | Run ESLint |
| `bun run lint:fix` | Fix ESLint errors |
| `bun run type-check` | TypeScript type checking |

## Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:8000   # Client-side
API_URL=http://backend:8000                  # Server-side (Docker)
```

## Project Structure

```
src/
├── app/                     # Next.js App Router
│   ├── (private)/           # Authenticated routes
│   │   ├── devices/         # Device management
│   │   ├── profile/         # User profile
│   │   └── admin/           # Admin panel
│   └── (public)/            # Login & register
├── components/
│   ├── common/              # Reusable components
│   │   ├── forms/           # AuthForm, DeviceForm
│   │   ├── screens/         # CenteredScreen, ErrorScreen
│   │   ├── sidebar/         # Navigation
│   │   ├── search/          # SearchBar, DataTable
│   │   ├── info/            # BackButton, InfoField, DeleteDialog
│   │   ├── notifications/   # NotificationsModal
│   │   └── toast/           # CalibrationToast
│   └── pages/               # Page-specific components
├── api/                     # API client functions
├── libs/
│   ├── redux/               # Store and slices
│   └── http/                # Fetch wrapper
├── hooks/                   # useWebSocket
├── interfaces/              # TypeScript types
├── constants/               # Routes, API endpoints
└── helpers/                 # Utilities
```

## Features

### User
- Real-time sensor monitoring with charts
- Device claiming and configuration
- Sensor threshold settings (min/max)
- Notifications management

### Admin
- System statistics dashboard
- User and device management
- Sensor details and readings

## Routes

| Route | Description |
|-------|-------------|
| `/auth/login` | Login |
| `/auth/register` | Register |
| `/devices` | Device list |
| `/devices/[id]` | Device dashboard |
| `/devices/[id]/settings` | Device settings |
| `/admin` | Admin dashboard |
| `/admin/devices` | All devices |
| `/admin/users` | All users |