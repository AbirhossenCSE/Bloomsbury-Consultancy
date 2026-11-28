<#
.SYNOPSIS
Restores workspace/ from the original Wix backup or a saved snapshot.
Preserves workspace\.git, workspace\node_modules, and workspace\.env.local,
and automatically saves current workspace files to backup\pre-restore\ before overwriting.
.EXAMPLE
.\restore-from-backup.ps1
.\restore-from-backup.ps1 -Snapshot snapshot-20261128-120000
.\restore-from-backup.ps1 -Force
#>
param(
    [string]$Snapshot = "",
    [switch]$Force
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Workspace = Join-Path $Root "workspace"

if ($Snapshot) {
    $Source = Join-Path $Root "backup\snapshots\$Snapshot"
    $SourceLabel = "snapshot '$Snapshot'"
} else {
    $Source = Join-Path $Root "backup\original-code"
    $SourceLabel = "original Wix release (rev b17642bf)"
}

if (-not (Test-Path $Source)) {
    throw "Backup source not found: $Source"
}

if (-not $Force) {
    $Confirm = Read-Host "Restore workspace\ from $SourceLabel? Current files will first be saved to backup\pre-restore\. Type YES to continue"
    if ($Confirm -ne "YES") {
        Write-Host "Restore cancelled." -ForegroundColor Yellow
        exit 0
    }
}

# 1. Safety snapshot of current workspace before overwriting
$Timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$PreRestore = Join-Path $Root "backup\pre-restore\pre-restore-$Timestamp"
if (Test-Path $Workspace) {
    New-Item -ItemType Directory -Force -Path $PreRestore | Out-Null
    robocopy $Workspace $PreRestore /E /XD "node_modules" "dist" ".astro" ".wix" ".wrangler" ".git" /XF ".env" ".env.local" ".env.production" "npm-install.log" /NFL /NDL /NJH /NJS /NC /NS | Out-Null
    if ($LASTEXITCODE -ge 8) {
        throw "Pre-restore safety backup failed with robocopy exit code $LASTEXITCODE"
    }
    Write-Host "Safety copy of current workspace saved to: $PreRestore" -ForegroundColor Cyan
}

# 2. Remove current working files in workspace\ while keeping .git, node_modules, and .env.local
New-Item -ItemType Directory -Force -Path $Workspace | Out-Null
$KeepTopLevel = @(".git", "node_modules", ".env.local")
Get-ChildItem -Force $Workspace | Where-Object { $KeepTopLevel -notcontains $_.Name } | ForEach-Object {
    Remove-Item -Recurse -Force $_.FullName
}

# 3. Copy clean files from backup source into workspace\
robocopy $Source $Workspace /E /XD ".git" "node_modules" /NFL /NDL /NJH /NJS /NC /NS | Out-Null
if ($LASTEXITCODE -ge 8) {
    throw "Restore copy failed with robocopy exit code $LASTEXITCODE"
}

Write-Host "Restored workspace\ from $SourceLabel." -ForegroundColor Green
Write-Host "Next steps:" -ForegroundColor White
Write-Host "  1. cd workspace" -ForegroundColor Gray
Write-Host "  2. npx astro build    (test local build)" -ForegroundColor Gray
Write-Host "  3. To publish the restored version back to live Wix site, ask Antigravity to release workspace\ or run your Wix release workflow." -ForegroundColor Gray
