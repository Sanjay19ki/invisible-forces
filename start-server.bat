@echo off
title Invisible Forces Server
cls
echo ========================================================
echo   Starting Invisible Forces Local Web Server...
echo ========================================================
echo.
cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel% equ 0 (
    echo [OK] Python detected. Starting server...
    python serve.py
    goto end
)

where py >nul 2>nul
if %errorlevel% equ 0 (
    echo [OK] Python launcher (py) detected. Starting server...
    py serve.py
    goto end
)

echo [!] Python not found. Opening index.html directly...
start index.html

:end
pause
