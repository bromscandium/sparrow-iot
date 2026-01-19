# Sparrow IoT Dashboard

IoT device monitoring dashboard built with Next.js 16, React 19, and Material UI.

## Quick Start

```bash
cd frontend

# Install dependencies
bun install

# Run development server
bun run dev

# Build for production
bun run build

# Start production server
bun run start
```

Open [http://localhost:3000](http://localhost:3000)

## Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start development server |
| `bun run build` | Build for production |
| `bun run start` | Start production server |
| `bun run lint` | Run ESLint |
| `bun run lint:fix` | Fix ESLint errors |
| `bun run type-check` | TypeScript type checking |

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Material UI 7
- **State:** Redux Toolkit
- **Charts:** Recharts
- **HTTP:** Axios

---

## TODO

### Admin Panel
- [ ] Implement admin login authentication
- [ ] Admin devices management (CRUD operations)
- [ ] Admin device detail view with configuration editing
- [ ] Admin sensor management with calibration settings
- [ ] Admin profile with audit logging
- [ ] User management capabilities

### Authentication & Authorization
- [ ] Implement role-based access control (admin/user)
- [ ] Add real JWT token generation with cryptographic signing
- [ ] Implement refresh token rotation
- [ ] Add multi-factor authentication
- [ ] Session management and logout from all devices

### Backend Integration
- [ ] Connect to real backend API
- [ ] Replace mock data with API calls
- [ ] Implement real-time updates (WebSocket/SSE)
- [ ] Add proper error handling for API failures
- [ ] Remove mock files from production build

### UI Improvements
- [ ] Add dark mode toggle
- [ ] Improve responsive design for mobile
- [ ] Add loading skeletons throughout the app
- [ ] Implement toast notifications for user feedback
- [ ] Add data export functionality (CSV, PDF)
- [ ] Improve accessibility (ARIA labels, keyboard navigation)

---

## Security Issues

> **WARNING:** This codebase is NOT production-ready. Address all critical issues before deployment.

### Critical

| Issue | Location | Description |
|-------|----------|-------------|
| Hardcoded Credentials | `mocks/mockUsers.ts` | Test passwords in source code |
| Base64 Token Encoding | `mocks/mockTokens.ts` | Tokens are NOT encrypted, only encoded |
| No Token Signature | `mocks/mockTokens.ts` | Tokens can be forged by anyone |

### High

| Issue | Location | Description |
|-------|----------|-------------|
| Weak Password Validation | `helpers/validators.ts` | Minimum 4 characters, no complexity |
| Mock Tokens in Auth Flow | `actions/auth.ts` | No real backend authentication |
| No CSRF Protection | All forms | Missing CSRF tokens |
| Insecure Cookies (Dev) | `helpers/cookies.ts` | Cookies not secure in development |

### Medium

| Issue | Location | Description |
|-------|----------|-------------|
| Weak Email Validation | `helpers/validators.ts` | Permissive regex allows invalid emails |
| Console Logging | Multiple files | Sensitive data may leak to console |
| No Rate Limiting | Auth endpoints | Brute force attacks possible |
| Weak Middleware Auth | `libs/proxy/auth.ts` | No token expiration checking |

### Required Security Fixes Before Production

1. Replace mock token system with real JWT (RS256/HS256)
2. Implement password hashing (bcrypt) on backend
3. Increase password requirements (12+ chars, complexity)
4. Remove all hardcoded credentials
5. Add CSRF tokens to all forms
6. Configure security headers (CSP, X-Frame-Options)
7. Implement rate limiting
8. Add token signature verification
9. Remove console.log statements
10. Move .env out of version control

---

## Project Structure

```
frontend/src/
├── app/                    # Next.js App Router pages
│   ├── (private)/          # Authenticated routes
│   │   ├── admin/          # Admin panel (TODO)
│   │   ├── devices/        # Device management
│   │   └── profile/        # User profile
│   └── (public)/           # Public routes
│       ├── admin/login/    # Admin login (TODO)
│       └── auth/           # User auth
├── components/             # React components
│   ├── common/             # Shared components
│   │   ├── chart/          # Chart components
│   │   ├── screens/        # Layout screens
│   │   └── ui/             # UI primitives
│   └── pages/              # Page-specific components
├── constants/              # App constants
├── enums/                  # TypeScript enums
├── helpers/                # Utility functions
├── interfaces/             # TypeScript interfaces
├── libs/                   # External integrations
│   ├── axios/              # HTTP client
│   ├── proxy/              # Middleware utilities
│   └── redux/              # State management
└── mocks/                  # Mock data (remove for production)
```
