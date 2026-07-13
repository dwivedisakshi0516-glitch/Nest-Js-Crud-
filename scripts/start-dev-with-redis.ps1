$ErrorActionPreference = 'Stop'

$root = Resolve-Path (Join-Path $PSScriptRoot '..')
$redisExe = Join-Path $root '.tools\redis-3.0.504\redis-server.exe'
$redisCli = Join-Path $root '.tools\redis-3.0.504\redis-cli.exe'

if (-not (Test-Path $redisExe)) {
  throw "Redis is not installed locally. Expected: $redisExe"
}

$redisJob = $null

function Wait-RedisReady {
  for ($i = 0; $i -lt 20; $i++) {
    try {
      $pong = & $redisCli -h 127.0.0.1 -p 6379 ping 2>$null
      if ($pong -eq 'PONG') {
        return
      }
    } catch {
      Start-Sleep -Milliseconds 500
    }

    Start-Sleep -Milliseconds 500
  }

  throw 'Redis did not become ready on 127.0.0.1:6379'
}

try {
  $appListener = Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue
  if ($appListener) {
    throw 'Port 3000 is already in use. Stop the existing Nest process with Ctrl+C, or close the terminal running it, then run this command again.'
  }

  $listener = Get-NetTCPConnection -LocalPort 6379 -State Listen -ErrorAction SilentlyContinue

  if (-not $listener) {
    $redisJob = Start-Job -Name 'nestjs-local-redis' -ScriptBlock {
      param($redisPath)
      & $redisPath --port 6379
    } -ArgumentList $redisExe
  }

  Wait-RedisReady
  Write-Host 'Redis is ready on 127.0.0.1:6379'

  Set-Location $root
  npm run start:dev
} finally {
  if ($redisJob) {
    Stop-Job $redisJob -ErrorAction SilentlyContinue
    Remove-Job $redisJob -Force -ErrorAction SilentlyContinue
  }
}
