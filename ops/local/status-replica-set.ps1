#Requires -Version 5.1
[CmdletBinding()]
param(
  [string]$BindIp = '127.0.0.1',
  [int]$Port = 27017,
  [string]$MongoBinDir = ''
)

$ErrorActionPreference = 'Stop'

function Resolve-Mongosh {
  param([string]$Hint)
  if ($Hint) {
    $p = Join-Path $Hint 'mongosh.exe'
    if (Test-Path $p) { return $p }
  }
  $candidates = @('C:\Program Files\MongoDB\Server\8.0\bin\mongosh.exe')
  foreach ($c in $candidates) { if (Test-Path $c) { return $c } }
  $cmd = Get-Command mongosh.exe -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  throw 'mongosh.exe not found'
}

$mongosh = Resolve-Mongosh -Hint $MongoBinDir
$uri = "mongodb://${BindIp}:${Port}/?directConnection=true"
& $mongosh $uri --quiet --eval @"
const h = db.hello();
const build = db.adminCommand({buildInfo:1});
const fcv = db.adminCommand({getParameter:1, featureCompatibilityVersion:1});
print(JSON.stringify({
  version: build.version,
  setName: h.setName,
  isWritablePrimary: !!h.isWritablePrimary,
  me: h.me,
  fcv: fcv.featureCompatibilityVersion && fcv.featureCompatibilityVersion.version
}, null, 2));
"@
