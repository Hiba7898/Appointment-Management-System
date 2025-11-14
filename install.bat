@echo off
REM Appointment Management System - Installation Script for Windows

echo ========================================================
echo    Appointment Management System
echo    Installation et Demarrage
echo ========================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js n'est pas installe!
    echo [INFO] Veuillez installer Node.js depuis: https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js est installe
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm n'est pas installe!
    pause
    exit /b 1
)

echo [OK] npm est installe
npm --version
echo.

echo [INFO] Installation des dependances...
call npm install

if %ERRORLEVEL% EQU 0 (
    echo [OK] Dependances installees avec succes!
) else (
    echo [ERROR] Erreur lors de l'installation des dependances
    pause
    exit /b 1
)

echo.
echo ========================================================
echo    Installation terminee avec succes!
echo ========================================================
echo.
echo Pour demarrer l'application, suivez ces etapes:
echo.
echo 1. Dans un premier terminal, lancez:
echo    npm run server
echo.
echo 2. Dans un second terminal, lancez:
echo    npm run dev
echo.
echo 3. Ouvrez votre navigateur a l'adresse:
echo    http://localhost:5173
echo.
echo Comptes de test:
echo    Admin: admin@example.com / admin123
echo    User:  user@example.com / user123
echo.
echo Consultez README.md pour plus d'informations
echo.
pause