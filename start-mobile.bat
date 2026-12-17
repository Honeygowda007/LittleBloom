@echo off
echo ===================================================
echo   Starting LittleBloom for Mobile (Expo Go / App)
echo ===================================================
start "LittleBloom Backend (Port 5000)" cmd /k "cd /d "%~dp0backend" && node server.js"
start "LittleBloom Mobile Metro" cmd /k "cd /d "%~dp0frontend" && npx expo start -c"
echo.
echo Scan the QR code shown in the Metro window using Expo Go on your mobile phone!
echo (Press 's' in the Metro window to switch to Expo Go if using development build)
echo (Press 'w' to simultaneously open in Web browser!)
echo.
pause
