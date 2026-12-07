@echo off
title Iniciando OC Forge (Vanilla JS)...
echo ===================================================
echo             INICIANDO OC FORGE - VANILLA JS
echo ===================================================
echo.
cd /d "%~dp0"
:: Verifica se a porta 8000 ja esta ativa. Se nao estiver, inicia o servidor.
netstat -ano | findstr :8000 >nul
if %errorlevel% equ 0 (
    echo O servidor ja esta rodando na porta 8000!
) else (
    echo Iniciando o servidor Python em segundo plano na porta 8000...
    start /b python -m http.server 8000
    timeout /t 2 >nul
)

echo Abrindo o navegador em http://localhost:8000...
start http://localhost:8000
echo.
echo Tudo pronto! Pode fechar esta janela.
timeout /t 3 >nul
