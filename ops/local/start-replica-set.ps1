#Requires -Version 5.1
<#
.SYNOPSIS
  Start the owned Stockroom local MongoDB single-member replica set (stockroom-local).
.NOTES
  Prefers native mongod 8.0.38 when executable; otherwise uses pinned Docker image
  mongo:8.0.38-noble@sha256:872223afd9b2ea8688ed47dad8abbc1eef89d8f2ef4c4a1bebfb448f09420ae2
  because WDAC blocks extracted/native Windows mongod on this machine.
#>
[CmdletBinding()]
param(
  [string]$DataDir = 'C:\stockroom-local\data',
  [string]$LogDir = 'C:\stockroom-local\logs',
  [string]$BindIp = '127.0.0.1',
  [int]$Port = 27017,
  [string]$ReplicaSetName = 'stockroom-local',
  [string]$ComposeFile = ''
)

$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force -Path $DataDir, $LogDir | Out-Null

if (-not $ComposeFile) {
  $ComposeFile = Join-Path $PSScriptRoot 'docker-compose.replica.yml'
}

function Test-PortFreeOrOwnedDocker {
  $conn = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
  if (-not $conn) { return }
  $proc = Get-Process -Id $conn.OwningProcess -ErrorAction SilentlyContinue
  if ($proc -and $proc.ProcessName -match 'com.docker|docker|wslrelay|vpnkit') { return }
  if ($proc -and $proc.ProcessName -eq 'mongod') {
    Write-Host "Native mongod already listening on $Port"
    return
  }
  throw "Port $Port is in use by unexpected process $($proc.ProcessName) PID $($conn.OwningProcess)"
}

Test-PortFreeOrOwnedDocker

$nativeCandidates = @(
  'C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe',
  'C:\stockroom-local\mongo-extract\MongoDB\Server\8.0\bin\mongod.exe',
  'C:\stockroom-local\mongodb-8.0.38\mongodb-win32-x86_64-windows-8.0.38\bin\mongod.exe'
)
$native = $nativeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
$useDocker = $true
if ($native) {
  try {
    & $native --version | Out-Null
    if ($LASTEXITCODE -eq 0) { $useDocker = $false }
  } catch {
    Write-Host "Native mongod present but blocked/unusable; falling back to pinned Docker image."
    $useDocker = $true
  }
}

if (-not $useDocker) {
  throw 'Native path not implemented in this fallback script revision; use Docker profile.'
}

Write-Host "Starting pinned Docker replica member from $ComposeFile"
docker compose -f $ComposeFile up -d
if ($LASTEXITCODE -ne 0) { throw "docker compose up failed: $LASTEXITCODE" }

$deadline = (Get-Date).AddSeconds(120)
do {
  Start-Sleep -Seconds 2
  $conn = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($conn) { break }
} while ((Get-Date) -lt $deadline)
if (-not (Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue)) {
  throw "MongoDB did not listen on ${BindIp}:${Port}"
}

Push-Location (Join-Path $PSScriptRoot '..\..\backend')
try {
  pnpm exec node ./src/scripts/database/initReplicaSet.mjs --host $BindIp --port $Port --replSet $ReplicaSetName
  if ($LASTEXITCODE -ne 0) { throw "Replica set init/verify failed: $LASTEXITCODE" }
} finally {
  Pop-Location
}
Write-Host "stockroom-local replica set is ready (Docker-backed 8.0.38)"
