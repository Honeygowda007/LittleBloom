@echo off
echo ===================================================
echo   Starting LittleBloom in Web Browser Mode
echo ===================================================
start "LittleBloom Backend (Port 5000)" cmd /k "cd /d "%~dp0backend" && node server.js"
start "LittleBloom Web (Port 8081)" cmd /k "cd /d "%~dp0frontend" && npx expo start --web"
echo.
echo LittleBloom Backend is running on http://localhost:5000
echo LittleBloom Web app is opening in your browser at http://localhost:8081
echo.
pause
