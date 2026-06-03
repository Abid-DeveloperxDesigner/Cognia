# Cognia

Cognia is a full-stack student stress and well-being analytics system for educational institutions. Students submit wellness surveys, while administrators review risk trends, wellness scores, stress drivers, and personalized recommendations.

## Stack

- Frontend: Next.js 15, React, TypeScript, Tailwind CSS, Zustand, Zod, React Hook Form, Recharts
- Backend: Node.js, Express, TypeScript, Prisma schema, JWT, bcrypt, Helmet, CORS, rate limiting, Zod validation
- Database target: PostgreSQL with Prisma ORM

## Project Structure

```text
backend/src
  analytics/
  config/
  controllers/
  middleware/
  prisma/
  recommendation-engine/
  routes/
  services/
  types/
  utils/
  validations/
frontend/src
  app/
  components/
  lib/
  store/
  types/
```

## Setup

```bash
npm install
npm run dev:backend
npm run dev:frontend
```

Create `backend/.env` from `backend/.env.example` and `frontend/.env.local` from `frontend/.env.example`.

## Frontend Routes

- `/` - premium landing page
- `/login` and `/register`
- `/student-dashboard`
- `/survey-center`
- `/wellness-insights`
- `/ai-recommendations`
- `/analytics-dashboard`
- `/reports-center`
- `/admin-dashboard`
- `/profile-settings`
- `/notification-center`
- `/institution-overview`
- `/risk-monitoring-center`
- `/export-reports-center`

## API Overview

- `POST /auth/register`
- `POST /auth/login`
- `GET /survey/questions`
- `POST /survey/submit`
- `GET /analytics/overview`
- `GET /analytics/stress-distribution`
- `GET /analytics/sleep-vs-stress`
- `GET /analytics/screen-time-analysis`
- `GET /analytics/high-risk-students`
- `GET /recommendations/:studentId`
- `GET /admin/dashboard`
- `GET /admin/export`

## Deployment

- Deploy `frontend` to Vercel and set `NEXT_PUBLIC_API_URL`.
- Deploy `backend` to Railway or Render and set `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`, and `PORT`.
- Run Prisma migrations against PostgreSQL before enabling persistent production storage.
