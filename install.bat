@echo off
echo ========================================
echo   ArchiBuilder - Installation
echo ========================================
echo.

echo Installation des dependances...
call npm install

if %errorlevel% neq 0 (
    echo.
    echo ERREUR: L'installation a echoue.
    echo Verifiez que Node.js est installe (https://nodejs.org)
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Installation terminee avec succes!
echo ========================================
echo.
echo Pour lancer l'application, executez:
echo   npm run dev
echo.
echo Ou double-cliquez sur start.bat
echo.
pause
