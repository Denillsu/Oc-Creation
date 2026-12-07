@echo off
REM Baixar do GitHub - OC Forge
REM Como usar: copie este arquivo para a pasta do projeto (oc-roulette)
REM e clique duas vezes nele. Ele baixa tudo que mudou no GitHub para o PC.
cd /d "%~dp0"
echo ============================================
echo  Baixando atualizacoes do GitHub...
echo ============================================
git pull
echo.
echo Pronto! Aperte qualquer tecla para fechar.
pause >nul
