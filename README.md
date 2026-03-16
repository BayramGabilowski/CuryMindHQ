# ⚡ FlowState

> Personal productivity app — Tasks · Habits · Job Tracker · Analytics

## Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 18 + TypeScript + Vite      |
| State      | Zustand                           |
| Styling    | TailwindCSS                       |
| Backend    | Node.js 20 + Express + TypeScript |
| ORM        | Prisma 5                          |
| Database   | PostgreSQL 16                     |
| Cache      | Redis 7                           |
| Proxy      | Nginx (production)                |
| Container  | Docker + Docker Compose           |

---

## Quick Start (Local)

```bash
# 1. Configure environment
cp .env.example .env
# Edit .env — set JWT_SECRET and ANTHROPIC_API_KEY

# 2. Start all services
docker compose up --build

# 3. Run migrations (first time only)
docker compose exec backend npx prisma migrate dev --name init

# 4. (Optional) Seed demo data
docker compose exec backend npm run seed
```

| Service   | URL                          |
|-----------|------------------------------|
| Frontend  | http://localhost:5173        |
| API       | http://localhost:4000/api    |
| Prisma UI | npx prisma studio (port 5555)|

---

## Production

```bash
docker compose -f docker-compose.prod.yml up --build -d
docker compose -f docker-compose.prod.yml exec backend npx prisma migrate deploy
```

---

## Project Structure

```
flowstate/
├── docker-compose.yml          # local dev
├── docker-compose.prod.yml     # production
├── .env.example
├── frontend/                   # React + TypeScript + Vite
├── backend/                    # Node.js + Express + Prisma
└── nginx/                      # Reverse proxy
```

---

## Useful Commands

```bash
# Logs
docker compose logs -f backend

# Database GUI
docker compose exec backend npx prisma studio

# Run backend tests
docker compose exec backend npm test

# Stop and remove volumes
docker compose down -v

# Rebuild a single service
docker compose up --build -d --no-deps backend
```

---

## Features

- **Tasks** — Table / Board / List / Chart views, time tracking, habit linking
- **Habits** — Daily/custom schedule, streak tracking, 7-day occurrence dots
- **Job Tracker** — Drag-and-drop URL parsing via Claude API, Kanban-style table
- **Calendar** — Monthly view with task events
- **Analytics** — Productivity score, category breakdown, time charts
- **Weather** — Kraków · Warsaw · Baku with 5-day forecast
