$ErrorActionPreference = "Stop"

function Write-Info($msg) { Write-Host "[run-dev] $msg" -ForegroundColor Cyan }
function Write-Warn($msg) { Write-Host "[run-dev] $msg" -ForegroundColor Yellow }
function Write-Err($msg) { Write-Host "[run-dev] $msg" -ForegroundColor Red }

$root = $PSScriptRoot
$backend = Join-Path $root "backend"
$frontend = Join-Path $root "frontend"

if (-not (Test-Path $backend)) { throw "Missing backend folder: $backend" }
if (-not (Test-Path $frontend)) { throw "Missing frontend folder: $frontend" }

try { node -v | Out-Null } catch { throw "Node.js is not available on PATH. Install Node.js 18+." }
try { npm -v | Out-Null } catch { throw "npm is not available on PATH. Install Node.js (includes npm)." }

Write-Info "Project root: $root"

function Ensure-NpmInstall($dir) {
  $nodeModules = Join-Path $dir "node_modules"
  if (Test-Path $nodeModules) {
    Write-Info "Dependencies already installed in: $dir"
    return
  }
  Write-Info "Installing dependencies in: $dir"
  Push-Location $dir
  try { npm install } finally { Pop-Location }
}

Ensure-NpmInstall $backend
Ensure-NpmInstall $frontend

$usersFile = Join-Path $backend "users.json"
if (Test-Path $usersFile) {
  try {
    $usersRaw = Get-Content -Raw -Path $usersFile
    $users = $usersRaw | ConvertFrom-Json
    if (-not $users -or $users.Count -eq 0) {
      Write-Warn "No users found in backend\users.json."
      Write-Warn "Run this once (in a real terminal) to create the login user:"
      Write-Warn "  cd `"$backend`"; node setup.js"
    }
  } catch {
    Write-Warn "Could not parse backend\users.json. If login fails, re-run: node setup.js"
  }
} else {
  Write-Warn "Missing backend\users.json. Run: cd `"$backend`"; node setup.js"
}

$jwtSecret = $env:JWT_SECRET
if (-not $jwtSecret) {
  $jwtSecret = ("jwt_" + [guid]::NewGuid().ToString("N") + "_" + [guid]::NewGuid().ToString("N"))
  Write-Warn "JWT_SECRET is not set in your environment."
  Write-Warn "Using a temporary JWT secret for this run only (not saved anywhere)."
}

$backendCmd = @"
cd `"$backend`"
`$env:JWT_SECRET = '$jwtSecret'
`$env:PORT = '5000'
npm run dev
"@

$frontendCmd = @"
cd `"$frontend`"
npm run dev -- --port 5173 --strictPort
"@

Write-Info "Starting backend in a new PowerShell window..."
Start-Process -FilePath "powershell" -ArgumentList @("-NoExit", "-Command", $backendCmd) | Out-Null

Write-Info "Starting frontend in a new PowerShell window..."
Start-Process -FilePath "powershell" -ArgumentList @("-NoExit", "-Command", $frontendCmd) | Out-Null

Start-Sleep -Milliseconds 500
Write-Info "Frontend URL: http://localhost:5173"
try {
  Write-Info "Opening http://localhost:5173"
  Start-Process "http://localhost:5173" | Out-Null
} catch {
  Write-Warn "Could not auto-open the browser (Start-Process failed). Open http://localhost:5173 manually."
}

Write-Info "Done. If the browser shows errors, check the two PowerShell windows for logs."
