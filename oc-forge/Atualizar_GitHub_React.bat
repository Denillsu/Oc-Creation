@echo off
REM Atualizar GitHub - OC Forge React
REM Como usar: clique duas vezes nele dentro da pasta oc-forge/
cd /d "%~dp0"
echo ============================================
echo  Enviando alteracoes do REACT para o GitHub...
echo ============================================
git add -A
git commit -m "Atualizacao React %date% %time%"
git push
echo.
echo Pronto! Aperte qualquer tecla para fechar.
pause >nul
