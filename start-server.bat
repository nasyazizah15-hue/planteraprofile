@echo off
title Plantera House — Local Development Server
echo.
echo ===============================================
echo   Plantera House — Local Development Server
echo ===============================================
echo.

REM Try Node.js serve
where node >nul 2>&1
if %errorlevel% == 0 (
    echo Starting server with Node.js...
    echo Open: http://localhost:3000
    echo Press Ctrl+C to stop.
    echo.
    npx --yes serve . -p 3000
    goto :eof
)

REM Try Python 3
where python >nul 2>&1
if %errorlevel% == 0 (
    echo Starting server with Python...
    echo Open: http://localhost:8080
    echo Press Ctrl+C to stop.
    echo.
    python -m http.server 8080
    goto :eof
)

REM Try Python 2
where python2 >nul 2>&1
if %errorlevel% == 0 (
    echo Starting server with Python 2...
    echo Open: http://localhost:8080
    echo Press Ctrl+C to stop.
    echo.
    python2 -m SimpleHTTPServer 8080
    goto :eof
)

echo.
echo ERROR: Neither Node.js nor Python was found on this system.
echo.
echo To view the website, install one of:
echo   - Node.js: https://nodejs.org
echo   - Python: https://python.org
echo.
echo Alternatively, install the VS Code "Live Server" extension
echo and right-click index.html to open with Live Server.
echo.
pause
