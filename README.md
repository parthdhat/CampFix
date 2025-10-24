# CampFix (Campus Utility Reporting System)

A full-stack web app for students to report campus issues and for admins/authorities to resolve them.

## Tech Stack
- Backend: Node.js (Express), MySQL, JWT, bcryptjs
- Frontend: React (Vite), Tailwind CSS, Axios
- Dev: nodemon, dotenv, eslint, prettier, jest/supertest, vitest
- Docker: MySQL, backend, frontend

## Quick Start

### 1) Database
- Create DB: run `db/schema.sql` then (optional) `db/seed.sql` in MySQL.

### 2) Backend
- Copy `backend/.env.example` to `backend/.env` and fill values.
- Install deps: `npm install` in `backend`.
- Run dev: `npm run dev` (http://localhost:5000)

### 3) Frontend
- Copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL`.
- Install deps: `npm install` in `frontend`.
- Run dev: `npm run dev` (http://localhost:5173)

### Docker (optional)
- `docker-compose up --build` will start MySQL, backend, frontend.

## API Summary
- Auth: `POST /api/auth/register`, `POST /api/auth/login`
- Complaints: `POST /api/complaints`, `GET /api/complaints/my`, `GET /api/complaints`, `PUT /api/complaints/:id/status`, `DELETE /api/complaints/:id`
- Admin: `GET /api/admin/reports`

## Testing
- Backend: set `RUN_DB_TESTS=true` and a reachable DB in `.env`, then `npm test`.
- Frontend: `npm test` in `frontend`.

## Structure
- `backend/` Express app with routes/controllers/middleware
- `frontend/` React app with pages/components
- `db/` schema and seed SQL
- `docs/` SRS and use cases

