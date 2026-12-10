# KKV SaaS Platform

An all-in-one SaaS platform for Hungarian small businesses (SMBs).  
*Status: Early development*

---

## Current Tech Stack

- **Backend:** Python 3.11+, FastAPI, Uvicorn, Pydantic Settings, SQLAlchemy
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
    ├── requirements.txt        # Python dependencies
    └── app/
        ├── __init__.py
        ├── main.py             # FastAPI app, CORS config, /health endpoint
        ├── core/
        │   ├── __init__.py
        │   └── config.py       # Settings loader (.env)
        ├── models/
        │   └── __init__.py     # Reserved for SQLAlchemy models
        └── modules/
            └── __init__.py     # Reserved for feature modules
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
git clone <your-repo-url>
cd kkv-saas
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
python3 -m venv .venv
source .venv/bin/activate          # macOS / Linux
# .venv\Scripts\Activate.ps1       # Windows (PowerShell)

# Install dependencies
pip install -r requirements.txt

# Start the development server
uvicorn app.main:app --reload
```

---

## Available Local URLs

| Endpoint | URL | Description |
| :--- | :--- | :--- |
| **Health Check** | `http://localhost:8000/health` | Verifies API and PostgreSQL connectivity |
| **Swagger UI** | `http://localhost:8000/docs` | Interactive API documentation |

---

## Git Workflow

- Create a feature branch from `main` using the Jira ticket ID (e.g. `feat/s1-b1-backend-setup`).
- Open a Pull Request to merge back into `main` once the ticket's Acceptance Criteria are met.