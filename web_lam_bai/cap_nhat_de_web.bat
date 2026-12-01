@echo off
chcp 65001 >nul
cd /d "%~dp0.."
python scripts\xuat_web_de.py
echo.
pause
