@echo off
cd /d "%~dp0"

echo ===== Creating PostgreSQL databases =====
"C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -f postgresql\init.sql

if errorlevel 1 (
    echo [ERROR] PostgreSQL init failed!
) else (
    echo [OK] PostgreSQL databases ready.
)

pause