@echo off
echo ========================================
echo   Movie Streaming App - Local Server
echo ========================================
echo.
echo Starting local server on port 8000...
echo.
echo Open your browser and go to:
echo http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

REM Try Python 3 first
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Using Python to start server...
    python -m http.server 8000
    goto :end
)

REM Try Python 2
python2 --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Using Python 2 to start server...
    python2 -m SimpleHTTPServer 8000
    goto :end
)

REM Try PHP
php --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Using PHP to start server...
    php -S localhost:8000
    goto :end
)

REM Try Node.js
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Using Node.js to start server...
    npx http-server -p 8000
    goto :end
)

echo ERROR: No suitable server found!
echo Please install one of the following:
echo - Python (recommended)
echo - PHP
echo - Node.js
echo.
pause

:end
