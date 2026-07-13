$ErrorActionPreference = 'SilentlyContinue'

$listeners = Get-NetTCPConnection -LocalPort 3000 -State Listen
foreach ($listener in $listeners) {
  Stop-Process -Id $listener.OwningProcess -Force
  Write-Host "Stopped process $($listener.OwningProcess) using port 3000"
}

$root = Resolve-Path (Join-Path $PSScriptRoot '..')
$redisExe = Join-Path $root '.tools\redis-3.0.504\redis-server.exe'

$redisProcesses = Get-Process redis-server | Where-Object { $_.Path -eq $redisExe }
foreach ($process in $redisProcesses) {
  Stop-Process -Id $process.Id -Force
  Write-Host "Stopped local Redis process $($process.Id)"
}

if (-not $listeners -and -not $redisProcesses) {
  Write-Host 'No local Nest or Redis process needed stopping.'
}
