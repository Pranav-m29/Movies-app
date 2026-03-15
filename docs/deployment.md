# Deployment Guide

## Frontend

- Target: Vercel or Netlify
- Build command: `npm run build --workspace frontend`
- Output directory: `frontend/dist`
- Environment:
  - `VITE_API_URL`
  - `VITE_SOCKET_URL`

## Backend

- Target: Railway or Render
- Root directory: `backend`
- Build command: `npm run build`
- Start command: `npm run start`
- Environment:
  - `DATABASE_URL`
  - `JWT_SECRET`
  - `JWT_REFRESH_SECRET`
  - `FRONTEND_URL`
  - `SMTP_HOST`
  - `SMTP_PORT`
  - `SMTP_USER`
  - `SMTP_PASS`
  - `GOOGLE_CLIENT_ID`
