Write-Host ""
Write-Host "================================="
Write-Host " Starting Infinity Search"
Write-Host "================================="
Write-Host ""

# Move to repository root
$repoRoot = Split-Path $PSScriptRoot -Parent
Set-Location $repoRoot

# Verify virtual environment exists
if (-not (Test-Path ".venv")) {
    Write-Host ".venv not found."
    Write-Host "Create it with:"
    Write-Host "python -m venv .venv"
    exit 1
}

# Activate virtual environment
& ".\.venv\Scripts\Activate.ps1"

# Install dependencies if requirements file exists
if (Test-Path "requirements.txt") {
    Write-Host "Installing requirements..."
    pip install -r requirements.txt
}

# Verify wsgi.py exists
if (-not (Test-Path "wsgi.py")) {
    Write-Host "ERROR: wsgi.py not found."
    exit 1
}

Write-Host ""
Write-Host "Starting server..."
Write-Host "URL: http://127.0.0.1:5000"
Write-Host ""

python wsgi.py