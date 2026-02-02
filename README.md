# Technical Test Application

A full-stack monorepo application built with **React** (frontend) and **NestJS** (backend), featuring JWT authentication and a modern UI.

## Features

- 🔐 JWT-based authentication
- 👤 Hardcoded credentials (admin/1234)
- 🎨 Modern UI with Tailwind CSS
- 📱 Responsive layout with sidebar and header
- ⚛️ React Context API for state management
- 🔒 Protected routes
- 🎯 TypeScript throughout

## Project Structure

```
prueba-hansel/
├── backend/          # NestJS API
│   ├── src/
│   │   ├── auth/     # Authentication module
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── .env          # Environment variables
│
├── frontend/         # React SPA
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── contexts/    # React contexts
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   └── types/       # TypeScript types
│   └── .env.development
│
└── package.json      # Root workspace config
```

## Prerequisites

- Node.js 18+ and npm
- Git

## Installation

### 1. Install root dependencies

```bash
npm install
```

### 2. Install backend dependencies

```bash
cd backend
npm install
cd ..
```

### 3. Install frontend dependencies

```bash
cd frontend
npm install
cd ..
```

## Running the Application

### Option 1: Run both services together (Recommended)

From the root directory:

```bash
npm run dev
```

This will start:
- Backend on `http://localhost:3000`
- Frontend on `http://localhost:5173`

### Option 2: Run services separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. You'll be redirected to the login page
3. Use the test credentials:
   - **Username:** `admin`
   - **Password:** `1234`
4. After successful login, you'll be redirected to the dashboard

## API Endpoints

### Authentication

- **POST** `/api/auth/login` - Login endpoint
  ```json
  {
    "username": "admin",
    "password": "1234"
  }
  ```
  Response:
  ```json
  {
    "access_token": "eyJhbGc...",
    "user": {
      "username": "admin"
    }
  }
  ```

- **GET** `/api/auth/profile` - Get current user (protected)
  - Requires: `Authorization: Bearer <token>` header

## Features Implemented

### Backend (NestJS)

- ✅ JWT authentication with hardcoded credentials
- ✅ Protected routes with guards
- ✅ CORS configuration for frontend
- ✅ Input validation with class-validator
- ✅ TypeScript strict mode
- ✅ Environment-based configuration

### Frontend (React + TypeScript)

- ✅ Login page with form validation
- ✅ Dashboard with sidebar and header
- ✅ React Context API for auth state
- ✅ Protected routes
- ✅ Token storage in localStorage
- ✅ Axios interceptors for token injection
- ✅ Tailwind CSS styling
- ✅ Responsive design
- ✅ Loading states
- ✅ Error handling

## Technology Stack

### Backend
- NestJS 10.x
- TypeScript
- JWT (jsonwebtoken)
- Passport.js
- Class Validator

### Frontend
- React 18.x
- TypeScript
- Vite
- React Router DOM
- Axios
- Tailwind CSS
- Context API

## Environment Variables

### Backend (`backend/.env`)
```
PORT=3000
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRATION=24h
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (`frontend/.env.development`)
```
VITE_API_URL=http://localhost:3000
```

## Project Scripts

### Root
- `npm run dev` - Run both backend and frontend
- `npm run dev:backend` - Run backend only
- `npm run dev:frontend` - Run frontend only
- `npm run build` - Build both projects
- `npm run build:backend` - Build backend only
- `npm run build:frontend` - Build frontend only

### Backend
- `npm run start:dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Run production build

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Testing the Application

### Manual Testing Checklist

1. **Login Flow**
   - ✓ Navigate to http://localhost:5173
   - ✓ Should redirect to /login
   - ✓ Try invalid credentials → show error
   - ✓ Try valid credentials (admin/1234) → redirect to dashboard

2. **Dashboard Access**
   - ✓ After login, displays dashboard with sidebar and header
   - ✓ Header shows username and logout button
   - ✓ Sidebar displays navigation links
   - ✓ Main content shows welcome message and stats

3. **Protected Routes**
   - ✓ Clear localStorage
   - ✓ Try accessing /dashboard directly → redirect to /login
   - ✓ Login successfully
   - ✓ Refresh page → stays logged in

4. **Logout**
   - ✓ Click logout button
   - ✓ Redirects to login
   - ✓ Token removed from localStorage

### API Testing with curl

**Test Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"1234"}'
```

**Test Protected Endpoint:**
```bash
curl http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting

### Backend won't start
- Make sure port 3000 is not in use
- Check that all dependencies are installed: `cd backend && npm install`
- Verify .env file exists with correct values

### Frontend won't start
- Make sure port 5173 is not in use
- Check that all dependencies are installed: `cd frontend && npm install`
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### Login not working
- Verify backend is running on http://localhost:3000
- Check browser console for errors
- Verify correct credentials: admin / 1234

### Styles not loading
- Make sure Tailwind is properly configured
- Try clearing browser cache
- Rebuild the frontend: `cd frontend && npm run build`

## Development Notes

- The application uses React Context API for state management as requested ("context7")
- Hardcoded credentials are intentionally used for testing purposes
- JWT tokens expire after 24 hours (configurable in .env)
- The monorepo structure allows easy management of both projects

## Future Enhancements

- [ ] Add database integration
- [ ] Implement user registration
- [ ] Add refresh token mechanism
- [ ] Create additional dashboard pages
- [ ] Add unit and integration tests
- [ ] Implement dark mode
- [ ] Add internationalization (i18n)

## License

This is a technical test application and is not licensed for production use.

## Author

Created for technical interview purposes.
