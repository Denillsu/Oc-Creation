@echo off
title Iniciando OC Forge (React)...
echo ===================================================
echo             INICIANDO OC FORGE (REACT)
echo ===================================================
echo.

:: Verifica se a porta 5177 ja esta ativa
netstat -ano | findstr :5173 >nul
if %errorlevel% equ 0 (
    echo O servidor de desenvolvimento ja esta rodando na porta 5173!
) else (
    echo Iniciando o servidor Vite na porta 5173...
    start /b cmd /c "cd /d "C:\Users\goade\.gemini\antigravity\scratch\oc-roulette\oc-forge" && npm run dev"
    timeout /t 3 >nul
)

echo Abrindo o navegador em http://localhost:5173...
start http://localhost:5173

echo.
echo Tudo pronto! Pode fechar esta janela.
timeout /t 3 >nul
