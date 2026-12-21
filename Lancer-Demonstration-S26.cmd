@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Installez Node.js 24 LTS puis relancez Lancer-S26.cmd.
  pause
  exit /b 1
)
if not exist node_modules\vite\bin\vite.js (
  call npm.cmd ci
  if errorlevel 1 goto :erreur
)
call npm.cmd run check
if errorlevel 1 goto :erreur
node scripts/serve-local.mjs --open
if errorlevel 1 goto :erreur
exit /b 0
:erreur
echo Le lancement S26 a echoue. Consultez le message ci-dessus.
pause
exit /b 1
