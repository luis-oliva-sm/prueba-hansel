# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Run Commands

This is an npm workspaces monorepo with `frontend/` and `backend/` packages.

```bash
# Install all dependencies (root + both workspaces)
npm install

# Run both frontend and backend concurrently
npm run dev

# Run individually
npm run dev:frontend    # Vite dev server on :5173
npm run dev:backend     # NestJS on :3000

# Build
npm run build           # Build both (backend first, then frontend)
npm run build:backend   # tsc → backend/dist/
npm run build:frontend  # tsc + vite build
```

No test framework or linter is currently configured.

## Architecture

**Full-stack TypeScript monorepo:** React frontend + NestJS backend, connected via REST API with JWT authentication.

### Backend (`backend/`)

NestJS application with a single `AuthModule` encapsulating all authentication logic:
- **JWT auth flow:** `AuthController` → `AuthService` (validates hardcoded admin/1234 credentials) → returns JWT via `@nestjs/jwt`
- **Route protection:** `JwtStrategy` (Passport) + `JwtAuthGuard` applied to protected endpoints
- **DTO validation:** `class-validator` + global `ValidationPipe` (whitelist + transform enabled)
- **Global API prefix:** `/api` — all routes are under `/api/*`
- **Config:** `@nestjs/config` reads from `backend/.env` (PORT, JWT_SECRET, JWT_EXPIRATION, CORS_ORIGIN)

### Frontend (`frontend/`)

React 18 SPA built with Vite and styled with Tailwind CSS:
- **Auth state:** `AuthContext` (React Context API) manages login state, token, and user info globally
- **Route protection:** `ProtectedRoute` component wraps authenticated routes, redirects to `/login`
- **API layer:** `authService.ts` uses Axios with interceptors that auto-inject the Bearer token from localStorage
- **Storage:** `utils/storage.ts` abstracts localStorage access for token and user data
- **Layout:** `MainLayout` composes `Header` + `Sidebar` around page content
- **Vite proxy:** `/api` requests proxy to `http://localhost:3000` in development

### API Endpoints

- `POST /api/auth/login` — accepts `{ username, password }`, returns `{ access_token, user }`
- `GET /api/auth/profile` — protected, returns current user (requires Bearer token)

## Environment Variables

**Backend** (`backend/.env` — must be created manually):
- `PORT`, `JWT_SECRET`, `JWT_EXPIRATION`, `NODE_ENV`, `CORS_ORIGIN`

**Frontend** (`frontend/.env.development` — committed):
- `VITE_API_URL=http://localhost:3000`

## Key Conventions

- TypeScript strict mode is enabled in both packages
- Backend uses experimental decorators (NestJS requirement)
- Frontend uses `react-jsx` transform (no React import needed in JSX files)
- Tailwind config extends with a custom `primary` color palette (blue shades)
- No database — auth uses hardcoded credentials in `AuthService`
