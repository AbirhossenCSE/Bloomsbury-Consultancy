<#
.SYNOPSIS
Creates a timestamped backup snapshot of the current workspace source files.
.EXAMPLE
.\create-backup.ps1
.\create-backup.ps1 -Label "before-homepage-redesign"
#>
param(
    [string]$Label = ""
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Workspace = Join-Path $Root "workspace"
$SnapshotsDir = Join-Path $Root "backup\snapshots"

if (-not (Test-Path $Workspace)) {
    throw "Workspace folder not found: $Workspace"
}

$Timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$SafeLabel = if ($Label) { "-" + ($Label -replace '[^a-zA-Z0-9_-]', '-') } else { "" }
$DestName = "snapshot-$Timestamp$SafeLabel"
$Dest = Join-Path $SnapshotsDir $DestName

New-Item -ItemType Directory -Force -Path $Dest | Out-Null

# Copy source/config files while excluding build artifacts, dependencies, env secrets, and .git
$ExcludeDirs = @("node_modules", "dist", ".astro", ".wix", ".wrangler", ".git")
$ExcludeFiles = @(".env", ".env.local", ".env.production", "npm-install.log")

robocopy $Workspace $Dest /E /XD $ExcludeDirs /XF $ExcludeFiles /NFL /NDL /NJH /NJS /NC /NS | Out-Null
$Code = $LASTEXITCODE
if ($Code -ge 8) {
    throw "Backup copy failed with robocopy exit code $Code"
}

$FileCount = (Get-ChildItem -Recurse -File -Force $Dest).Count
Write-Host "Backup snapshot created: $Dest ($FileCount files)" -ForegroundColor Green
