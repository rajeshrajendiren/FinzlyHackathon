$ErrorActionPreference = "Stop"

if (-not (Test-Path ".venv")) {
  Write-Host "Creating venv..."
  python -m venv .venv
}

Write-Host "Activating venv..."
. .\.venv\Scripts\Activate.ps1

Write-Host "Installing deps..."
pip install -r requirements.txt

Write-Host "Starting server..."
uvicorn app.main:app --reload --port 8000

