#Requires -Version 5.1
[CmdletBinding()]
param(
  [string]$ComposeFile = ''
)
$ErrorActionPreference = 'Stop'
if (-not $ComposeFile) {
  $ComposeFile = Join-Path $PSScriptRoot 'docker-compose.replica.yml'
}
docker compose -f $ComposeFile down
Write-Host "Stopped stockroom-local docker compose profile"
