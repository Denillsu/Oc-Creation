@echo off
REM Atualizar GitHub - OC Forge
REM Como usar: copie este arquivo para a pasta do projeto (oc-roulette)
REM e clique duas vezes nele. Ele envia tudo que mudou para o GitHub.
cd /d "%~dp0"
echo ============================================
echo  Enviando alteracoes para o GitHub...
echo ============================================
git add -A
git commit -m "Atualizacao %date% %time%"
git push
echo.
echo Pronto! Aperte qualquer tecla para fechar.
pause >nul
