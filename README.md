# Barcode Registration System

A full-stack registration and barcode management system. Register people via a web form, get a unique code and a scannable barcode, then look up registrants by scanning barcodes with a phone or webcam.

- **Frontend**: Next.js 16 (TypeScript, Tailwind CSS)
- **Backend**: FastAPI (Python 3.11+)
- **Database**: SQLite (local dev) — swap `DATABASE_URL` to PostgreSQL for production

---

## Prerequisites

| Tool | Minimum version |
| --- | --- |
| Python | 3.11 |
| Node | 18 |
| npm | 9 |

---

## Local Setup

### 1. Clone the repo

```bash
git clone https://github.com/Alireza-Ezaz/barcode-registration-system.git
cd barcode-registration-system
```

### 2. Backend

```bash
cd backend

# Copy env file and adjust if needed
cp .env.example .env

# Create virtual environment and install dependencies
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt

# Start the API server
uvicorn app.main:app --reload
```

Server runs at <http://localhost:8000> — interactive API docs at <http://localhost:8000/docs>.

> **Optional:** seed 20 fake registrations for testing
>
> ```bash
> python seed.py
> ```

### 3. Frontend

```bash
cd frontend

# Copy env file
cp .env.local.example .env.local

npm install
npm run dev
```

Open <http://localhost:3000> in your browser.

---

## Environment Variables

### `backend/.env`

| Variable | Default | Description |
| --- | --- | --- |
| `DATABASE_URL` | `sqlite:///./nima.db` | SQLAlchemy database URL |
| `STATIC_DIR` | `static` | Directory where barcode PNGs are saved |
| `CORS_ORIGINS` | `http://localhost:3000` | Comma-separated allowed origins |

### `frontend/.env.local`

| Variable | Default | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Backend API base URL |

---

## Features

| Page | URL | Description |
| --- | --- | --- |
| Register | `/register` | Fill in a form; get a unique code and barcode PNG |
| Scan | `/scan` | Point camera at a barcode to look up a person |
| People | `/people` | Search and browse all registrations |
| Detail | `/people/:id` | Full person info and barcode download |

---

## API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/health` | Health check |
| `POST` | `/registrations` | Create a registration |
| `GET` | `/registrations` | List registrations (`?search=`, `?skip=`, `?limit=`) |
| `GET` | `/registrations/{id}` | Get registration by ID |
| `GET` | `/scan/{code}` | Look up person by barcode code |
| `GET` | `/static/barcodes/{code}.png` | Download barcode image |

---

## Project Structure

```text
barcode-registration-system/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI app entry point
│   │   ├── config.py        # Settings (reads .env)
│   │   ├── database.py      # SQLAlchemy setup
│   │   ├── models.py        # Registration ORM model
│   │   ├── schemas.py       # Pydantic schemas
│   │   ├── routers/         # API route handlers
│   │   └── services/        # Business logic (code + barcode generation)
│   ├── static/barcodes/     # Generated barcode PNG files
│   ├── seed.py              # Test data seeder
│   ├── .env.example
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── app/             # Next.js App Router pages
    │   ├── components/      # Reusable UI components
    │   └── lib/api.ts       # Typed fetch helpers
    └── .env.local.example
```

---

## PostgreSQL (Production)

Set `DATABASE_URL` in `backend/.env` to your Postgres connection string:

```text
DATABASE_URL=postgresql://user:password@host:5432/dbname
```

No other changes needed — the code auto-detects SQLite vs Postgres.
