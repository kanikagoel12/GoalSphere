# Goal Setting & Tracking Portal

Enterprise-grade hackathon demo for Atomberg — goal creation, manager approval, quarterly check-ins, and admin analytics.

## Architecture

```mermaid
flowchart TB
    subgraph Frontend["Frontend (React + Vite)"]
        UI[Pages & Components]
        API_CLIENT[Axios API Client]
        AUTH[Auth Context / localStorage]
    end

    subgraph Backend["Backend (Spring Boot)"]
        CTRL[REST Controllers]
        SVC[Service Layer]
        REPO[JPA Repositories]
        ENT[Entities]
    end

    DB[(PostgreSQL)]

    UI --> AUTH
    UI --> API_CLIENT
    API_CLIENT -->|HTTP REST| CTRL
    CTRL --> SVC
    SVC --> REPO
    REPO --> ENT
    ENT --> DB
```

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 19, Vite, TypeScript, Tailwind CSS, shadcn-style UI, Axios, Recharts |
| Backend | Spring Boot 3.4, Spring Data JPA, Validation |
| Database | PostgreSQL |

## Project Structure

```
Atomberg/
├── backend/          # Spring Boot REST API
├── frontend/         # React SPA
├── database/         # schema.sql + seed.sql
└── README.md
```

## Prerequisites

- Java 17+
- Node.js 18+
- PostgreSQL 14+
- Maven 3.8+

## Database Setup

```sql
CREATE DATABASE goal_portal;
```

Option A — let JPA auto-create tables (`ddl-auto: update`) and use built-in seed on first run.

Option B — run SQL scripts:

```bash
psql -U postgres -d goal_portal -f database/schema.sql
psql -U postgres -d goal_portal -f database/seed.sql
```

Update credentials in `backend/src/main/resources/application.yml` if needed.

## Backend Setup

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

> No global Maven install needed — `mvnw.cmd` downloads Maven automatically on first run.

API runs at **http://localhost:8080**

## Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

App runs at **http://localhost:5173**

## Demo Login

Use mock login buttons on the login page (no password):

| Button | User | Role |
|--------|------|------|
| Login as Employee | John Employee | EMPLOYEE |
| Login as Manager | Sarah Manager | MANAGER |
| Login as Admin | Admin User | ADMIN |

Role is stored in `localStorage`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/role/{role}` | Get demo user by role |
| GET | `/api/goals/employee/{id}` | Employee goals |
| GET | `/api/goals/manager/{id}` | Team goals |
| POST | `/api/goals/employee/{id}` | Create goal |
| POST | `/api/goals/employee/{id}/submit` | Submit goals |
| PATCH | `/api/goals/{id}/approve` | Approve/reject |
| PATCH | `/api/goals/{id}/unlock` | Admin unlock |
| PUT | `/api/quarterly-updates/goal/{goalId}/employee/{id}` | Upsert check-in |
| GET | `/api/analytics/dashboard` | Admin analytics |

## Features

### Employee
- Dashboard with progress cards
- Create/edit goals (max 8, weightage 10–100%, total = 100%)
- Submit goals to manager
- Quarterly check-ins (planned vs actual)

### Manager
- Team dashboard
- Approve/reject with inline edit & comments
- Check-in review & feedback

### Admin
- Analytics charts (Recharts)
- Unlock locked goals
- Pending approvals/check-ins tracking

## Build for Production

```bash
# Backend
cd backend && mvn clean package

# Frontend
cd frontend && npm run build
```

## License

Hackathon demo — internal use.
