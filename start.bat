@echo off
title Sahitya Rachanalu Creative Website
echo ==================================================
echo   Starting Sahitya Rachanalu Creative Website
echo ==================================================
echo.

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Node.js is required but was not found on PATH.
    echo Install it from https://nodejs.org and try again.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing dependencies, first run only...
    call npm install
)

echo Starting the dev server on http://localhost:5173 ...
call npm run dev

pause
