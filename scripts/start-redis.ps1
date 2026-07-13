$ErrorActionPreference = 'Stop'

$root = Resolve-Path (Join-Path $PSScriptRoot '..')
$redisExe = Join-Path $root '.tools\redis-3.0.504\redis-server.exe'
$redisCli = Join-Path $root '.tools\redis-3.0.504\redis-cli.exe'

if (-not (Test-Path $redisExe)) {
  throw "Redis is not installed locally. Expected: $redisExe"
}

$listener = Get-NetTCPConnection -LocalPort 6379 -State Listen -ErrorAction SilentlyContinue
if ($listener) {
  & $redisCli -h 127.0.0.1 -p 6379 ping
  exit 0
}

& $redisExe --port 6379
