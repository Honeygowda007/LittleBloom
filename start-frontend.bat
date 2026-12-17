@echo off
title LittleBloom Frontend
cd /d "%~dp0frontend"
echo ==============================================
echo   Starting LittleBloom Expo Metro (Port 8081)
echo ==============================================
npx expo start -c
pause
