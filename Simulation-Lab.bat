@echo off
setlocal
title Avereth - Simulation Lab
pushd "%~dp0avereth-engine" || goto missing
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 20 ? 0 : 1)" 2>nul
if errorlevel 1 (
  echo Bitte Node.js 20 oder neuer installieren und dieses Fenster erneut starten.
  goto failed
)
node tools\sim\ui\server.mjs
if errorlevel 1 goto failed
popd
exit /b 0
:failed
popd
echo Das Labor wurde beendet. Bitte die Meldung oben pruefen.
pause
exit /b 1
:missing
echo Der Ordner avereth-engine fehlt. Bitte das vollstaendige Repository entpacken.
pause
exit /b 1
