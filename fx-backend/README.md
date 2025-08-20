FX Spot Trading API (FastAPI)

Endpoints
- GET /healthz
- GET /symbols
- GET /rates?base=USD&quote=INR
- POST /trades { base, quote, side, amount, rate? }
- GET /trades

Run (Windows PowerShell)
```
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

