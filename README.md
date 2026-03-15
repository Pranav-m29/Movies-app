# Neon Stream

Neon Stream is a full-stack movie streaming and reviewing platform with a futuristic cinematic UI, live community interactions, custom video playback, JWT authentication, admin analytics, and a PostgreSQL-ready backend.

## Stack

- Frontend: React, Vite, TypeScript, Tailwind CSS, Framer Motion
- Backend: Node.js, Express, Prisma, PostgreSQL, Socket.IO
- Auth: JWT, refresh sessions, Google sign-in hook, email verification, password reset
- Deploy: Vercel/Netlify for frontend, Railway/Render for backend, Supabase/PostgreSQL for database

## Project Structure

```text
frontend/   Cinematic SPA
backend/    Express API + Prisma schema
docs/       Design system, prototype map, deployment guide
```

## Quick Start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment files:

   ```bash
   copy frontend\.env.example frontend\.env
   copy backend\.env.example backend\.env
   ```

3. Set up PostgreSQL and update `backend/.env`.

4. Generate Prisma client and seed demo data:

   ```bash
   npm run seed
   ```

5. Run apps:

   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```

## Deliverables Included

- Futuristic design system and Figma-ready page blueprint
- Full React frontend with animated pages and reusable components
- Express backend with modular routes/controllers/services
- PostgreSQL Prisma schema and seed data
- Admin dashboard, comments, reviews, watchlist, search, and recommendations
- Deployment templates and Docker setup
