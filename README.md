# Appointment Booking System — SaaS Scaffold

This repository contains a backend (Node/Express/MongoDB) and frontend (React/Vite/Tailwind) scaffold for an appointment booking SaaS targeting admin/provider/user flows.

## Quickstart (local dev)

### Prereqs
- Node.js 18+
- Docker & docker-compose (optional but recommended)

### Backend
1. `cd backend`
2. copy `.env.example` to `.env` and fill DB_URI
3. `npm install`
4. `node src/seed/seedAdmin.js` to create seeded admin (email: `logeshragul6@gmail.com`, initial password: `TempPass@2025`)
5. `npm run dev` (or `node src/server.js`)

### Frontend
1. `cd frontend`
2. `npm install`
3. copy `.env.example` to `.env`
4. `npm run dev`

## Deploy
- Frontend: Vercel — set `VITE_API_BASE` to your backend URL
- Backend: Render/Heroku — set environment variables in dashboard
- DB: MongoDB Atlas — set `DB_URI`

## Notes
- Replace seeded admin password immediately.
- For production notifications, configure SMTP and Twilio credentials.
- Use Redis + Bull for reliable reminder scheduling.
