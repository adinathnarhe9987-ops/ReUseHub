# ReUseHub

A full-stack web application initialized with a **Python FastAPI** backend and a **React + Vite + Tailwind CSS** frontend.

## Project Structure

```text
ReUseHub/
├── backend/
│   ├── .venv/                  # Existing Python virtual environment
│   ├── app/
│   │   ├── api/
│   │   │   ├── routes/
│   │   │   │   └── health.py   # Health-check endpoint
│   │   │   └── router.py       # Central API router
│   │   ├── core/
│   │   │   └── config.py       # Pydantic settings & CORS config
│   │   ├── models/             # Database models
│   │   ├── schemas/            # Pydantic schemas
│   │   ├── services/           # Business logic services
│   │   └── main.py             # FastAPI application factory
│   ├── .env.example            # Backend environment template
│   └── requirements.txt        # Python dependencies
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── hooks/              # Custom React hooks
│   │   ├── pages/              # Page-level views
│   │   ├── services/
│   │   │   └── api.js          # Backend API client
│   │   ├── utils/              # Shared frontend utilities
│   │   ├── App.jsx             # Root component (with backend health check)
│   │   ├── index.css           # Tailwind CSS entry point
│   │   └── main.jsx            # React DOM entry point
│   ├── .env.example            # Frontend environment template
│   ├── index.html
│   ├── package.json
│   └── vite.config.js          # Vite + React + Tailwind plugin config
├── docs/                       # Project documentation
└── README.md
```

## Prerequisites

- **Python** 3.15+ (with the existing `backend/.venv` virtual environment)
- **Node.js** 20+ and **npm**

## Backend Setup (FastAPI)

1. Activate the existing virtual environment:

   ```powershell
   .\backend\.venv\Scripts\Activate.ps1
   ```

2. Install dependencies (already installed in `backend/.venv`):

   ```powershell
   pip install -r backend/requirements.txt
   ```

3. (Optional) Create `backend/.env` from `backend/.env.example`:

   ```powershell
   Copy-Item backend\.env.example backend\.env
   ```

4. Run the development server from `backend/`:

   ```powershell
   Set-Location backend
   .\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```

   - API Root: `http://127.0.0.1:8000/`
   - Health Check: `http://127.0.0.1:8000/api/v1/health`
   - Interactive Docs (Swagger UI): `http://127.0.0.1:8000/docs`

## Frontend Setup (React + Vite + Tailwind CSS)

1. Install dependencies:

   ```powershell
   Set-Location frontend
   npm install
   ```

2. (Optional) Create `frontend/.env` from `frontend/.env.example`:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Run the Vite development server:

   ```powershell
   npm run dev
   ```

   - Frontend Dev Server: `http://localhost:5173`

4. Lint and build for production:

   ```powershell
   npm run lint
   npm run build
   ```

## CORS Configuration

The backend allows requests from `http://localhost:5173` and `http://127.0.0.1:5173` by default via `CORS_ORIGINS` in `backend/app/core/config.py`.
