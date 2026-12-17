@echo off
title LittleBloom Backend
cd /d "%~dp0backend"
echo ==============================================
echo   Starting LittleBloom Backend Server (Port 5000)
echo ==============================================
node server.js
pause
