@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0create-backup.ps1" %*
