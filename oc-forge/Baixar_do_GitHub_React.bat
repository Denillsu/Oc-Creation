@echo off
REM Baixar do GitHub - OC Forge React
REM Como usar: clique duas vezes nele dentro da pasta oc-forge/
cd /d "%~dp0"
echo ============================================
echo  Baixando atualizacoes do GitHub para o REACT...
echo ============================================
git pull
echo.
echo Pronto! Aperte qualquer tecla para fechar.
pause >nul
