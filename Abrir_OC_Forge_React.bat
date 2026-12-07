@echo off
title Iniciando OC Forge (React)...
echo ===================================================
echo             INICIANDO OC FORGE - REACT
echo ===================================================
echo.
cd /d "%~dp0\oc-forge"
:: Verifica se a porta 5173 ja esta ativa. Se nao estiver, inicia o Vite.
netstat -ano | findstr :5173 >nul
if %errorlevel% equ 0 (
    echo O servidor Vite ja esta rodando na porta 5173!
) else (
    echo Iniciando o servidor Vite em segundo plano na porta 5173...
    start /b npm run dev
    timeout /t 5 >nul
)

echo Abrindo o navegador em http://localhost:5173...
start http://localhost:5173
echo.
echo Tudo pronto! Pode fechar esta janela.
timeout /t 3 >nul
