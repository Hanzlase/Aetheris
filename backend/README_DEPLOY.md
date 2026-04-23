# Backend deployment notes (Railway)

- Uses `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Files included:
  - `railway.toml`
  - `Procfile`

Env vars:
- `PORT` (Railway provides)
- `DATABASE_URL` (later)

Run locally:
- `uvicorn app.main:app --reload --port 8000`
