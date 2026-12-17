@echo off
echo ==============================================================
echo   LittleBloom - Universal Web & Mobile Launcher
echo ==============================================================
start "LittleBloom Backend (Port 5000)" cmd /k "cd /d "%~dp0backend" && node server.js"
start "LittleBloom Universal Frontend (Web & Mobile)" cmd /k "cd /d "%~dp0frontend" && npx expo start -c"
echo.
echo 🌸 LittleBloom Backend: http://localhost:5000 (API Port 5000)
echo 📱 Mobile: Scan the Metro QR code with Expo Go on your phone
echo 🌐 Web: Press 'w' in the frontend terminal or visit http://localhost:8081
echo.
pause
