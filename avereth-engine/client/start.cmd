@echo off
rem Avereth standalone client: starts the local server (offline without a key) and opens the browser.
cd /d "%~dp0.."
node client\serve.mjs %*
pause
