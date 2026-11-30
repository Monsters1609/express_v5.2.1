@echo off
cd /d "%~dp0"

echo ===== Creating MySQL databases =====
"C:\laragon\bin\mysql\mysql-8.4.3-winx64\bin\mysql.exe" -u root -pducdat1609 < mysql\init.sql

if errorlevel 1 (
    echo [ERROR] MySQL init failed!
) else (
    echo [OK] MySQL databases ready.
)

pause