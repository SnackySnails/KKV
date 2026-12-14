# KKV SaaS — Backend API

FastAPI backend service backed by PostgreSQL 16, SQLAlchemy 2.0, and Alembic.

---

## Folder Architecture

```text
backend/
├── alembic/
│   ├── env.py                  # Alembic runtime config (reads DATABASE_URL from ../.env)
│   └── versions/               # Auto-generated migration scripts
├── alembic.ini
├── requirements.txt
└── app/
    ├── main.py                 # App initialization, CORS middleware, router registration
    ├── core/
    │   ├── config.py           # Pydantic Settings (.env loader)
    │   ├── database.py         # SQLAlchemy engine, SessionLocal, get_db()
    │   └── security.py         # bcrypt hashing & HS256 JWT token generation
    ├── models/                 # Core database models (loosely coupled)
    │   ├── base.py
    │   ├── user.py
    │   ├── client.py
    │   ├── calendar_event.py
    │   └── invoice.py
    └── modules/                # Vertical feature slices
        └── auth/
            ├── router.py       # /api/v1/auth endpoints
            ├── schemas.py      # Pydantic request/response DTOs
            └── service.py      # Registration & authentication business logic
```

---

## Setup & Running Locally

Ensure the PostgreSQL Docker container is running from the repository root (`docker compose up -d`), then run from the `backend/` directory:

```bash
# 1. Create and activate virtual environment
python3 -m venv .venv
source .venv/bin/activate          # macOS / Linux
# .venv\Scripts\Activate.ps1       # Windows (PowerShell)

# 2. Install dependencies
pip install -r requirements.txt

# 3. Run database migrations
alembic upgrade head

# 4. Start FastAPI with hot-reload
uvicorn app.main:app --reload
```

---

## Database & Migrations (Alembic)

The database currently includes 4 core tables created via Alembic:

- `users` — Account credentials, company info, and calendar sync tokens (`ics_feed_token`, `google_refresh_token`)
- `clients` — SMB customer records (CRM)
- `calendar_events` — Appointments with optional `client_id` (loose coupling via `client_name`)
- `invoices` — Billing records with optional `client_id` and provider metadata

### Common Alembic Commands

```bash
# Apply all pending migrations
alembic upgrade head

# Create a new migration after modifying SQLAlchemy models
alembic revision --autogenerate -m "describe_change"

# Check current migration revision
alembic current
```

---

## Implemented API Endpoints

Interactive testing is available at `http://localhost:8000/docs`.

### System

- `GET /health` — Checks server status and PostgreSQL database connectivity.

### Authentication (`/api/v1/auth`)

- `POST /api/v1/auth/register` — Registers a new user (`201 Created`). Hashes passwords with `bcrypt` and rejects duplicate emails (`400 Bad Request`).
  - **Body:** `{"email": "user@example.com", "password": "string (min 8 chars)", "full_name": "string", "company_name": "string | null"}`
- `POST /api/v1/auth/login` — Authenticates credentials and returns a 24-hour Bearer JWT (`200 OK` or `401 Unauthorized`).
  - **Body:** `{"email": "user@example.com", "password": "string"}`
  - **Response:** `{"access_token": "<jwt>", "token_type": "bearer"}`
