# KKV SaaS Platform

An all-in-one SaaS platform for Hungarian small businesses (SMBs).  
_Status: Early development (Sprint 1 — Database & Authentication API ready)._

---

## Current Tech Stack

- **Backend:** Python 3.11+, FastAPI, Uvicorn, Pydantic Settings, SQLAlchemy 2.0, Alembic, PyJWT, bcrypt
- **Database:** PostgreSQL 16 (via Docker Compose)

---

## Current Repository Structure

```text
KKV/
├── .env.example                # Environment variable template
├── .gitignore
├── docker-compose.yml          # Local PostgreSQL 16 container
├── README.md
└── backend/
    ├── alembic/                # Database migrations
    ├── alembic.ini             # Alembic configuration
    ├── requirements.txt        # Python dependencies
    ├── README.md               # Backend-specific setup & API docs
    └── app/
        ├── __init__.py
        ├── main.py             # FastAPI app, CORS config, /health & routers
        ├── core/
        │   ├── __init__.py
        │   ├── config.py       # Settings loader (.env)
        │   ├── database.py     # SQLAlchemy engine & session dependency
        │   └── security.py     # Password hashing (bcrypt) & JWT helpers
        ├── models/
        │   ├── __init__.py
        │   ├── base.py         # SQLAlchemy DeclarativeBase
        │   ├── user.py         # User model
        │   ├── client.py       # Client (CRM) model
        │   ├── calendar_event.py # CalendarEvent model
        │   └── invoice.py      # Invoice model
        └── modules/
            ├── __init__.py
            └── auth/           # Authentication module (register & login)
```

---

## Prerequisites

- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (running in the background)
- [Python 3.11+](https://www.python.org/downloads/)

---

## Local Development Setup

### 1. Clone & Configure Environment

```bash
git clone https://github.com/SnackySnails/KKV.git
cd KKV
cp .env.example .env
```

Review the values in `.env` and update `SECRET_KEY` as needed. Do not commit `.env` to Git.

### 2. Start PostgreSQL (Docker)

```bash
docker compose up -d
```

Verify that the container is running:

```bash
docker ps
```

### 3. Run the Backend (FastAPI)

```bash
cd backend

# Create and activate a virtual environment
python -m venv .venv
source .venv/bin/activate          # macOS / Linux
# .venv\Scripts\Activate.ps1       # Windows (PowerShell)

# Install dependencies
pip install -r requirements.txt

# Apply database migrations
alembic upgrade head

# Start the development server
uvicorn app.main:app --reload
```

For detailed backend documentation (database schema, migrations, API endpoints), see [`backend/README.md`](backend/README.md).

---

## Available Local URLs

| Endpoint         | URL                            | Description                              |
| :--------------- | :----------------------------- | :--------------------------------------- |
| **Health Check** | `http://localhost:8000/health` | Verifies API and PostgreSQL connectivity |
| **Swagger UI**   | `http://localhost:8000/docs`   | Interactive API documentation            |

---

## Git Workflow

- Create a feature branch from `development` using the Jira ticket ID (e.g. `feat/s1-b4-auth-me`).
- Open a Pull Request to merge back into `development` once the ticket's Acceptance Criteria are met.
