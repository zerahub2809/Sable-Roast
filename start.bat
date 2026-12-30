@echo off
title SABLE ROAST WEBSITE
color 0B

cd /d "%~dp0"

echo.
echo ==========================================
echo          SABLE ROAST WEBSITE
echo ==========================================
echo.

echo Checking project files...

if not exist "package.json" (
    echo ERROR: package.json not found.
    pause
    exit /b 1
)

if not exist "server.mjs" (
    echo ERROR: server.mjs not found.
    pause
    exit /b 1
)

echo Checking Node.js...

node --version
if errorlevel 1 (
    echo ERROR: Node.js is unavailable.
    pause
    exit /b 1
)

echo.
echo Finding an available port...

for /f "delims=" %%P in ('powershell -NoProfile -Command "$p=4173; while ($p -le 4190) { $l=[Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,$p); try { $l.Start(); $l.Stop(); Write-Output $p; exit 0 } catch { try {$l.Stop()} catch {}; $p++ } }; exit 1"') do set "PORT=%%P"

if not defined PORT (
    echo ERROR: No available port found.
    pause
    exit /b 1
)

echo.
echo ==========================================
echo Website address: http://localhost:%PORT%
echo ==========================================
echo.
echo Opening browser...

start "" powershell -NoProfile -Command "Start-Sleep -Seconds 2; Start-Process 'http://localhost:%PORT%'"

echo Starting SABLE ROAST...
echo Keep this window open while using the website.
echo Press CTRL+C to stop.
echo.

set "PORT=%PORT%"
call npm start

echo.
echo SABLE ROAST server stopped.
pause