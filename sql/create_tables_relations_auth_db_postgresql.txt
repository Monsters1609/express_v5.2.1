@echo off
cd /d "%~dp0"

set PSQL_EXE="C:\Program Files\PostgreSQL\18\bin\psql.exe"
set DB_NAME=auth_db
set DB_USER=postgres
set PGPASSWORD=ducdat1609

echo ===== Dang nap Tables vao PostgreSQL =====
for %%f in (postgresql\auth\tables\*.sql) do (
    echo Dang chay: %%~nxf
    %PSQL_EXE% -U %DB_USER% -d %DB_NAME% -f "%%f"
)

echo ===== Dang nap Relations vao PostgreSQL =====
for %%f in (postgresql\auth\relations\*.sql) do (
    echo Dang chay: %%~nxf
    %PSQL_EXE% -U %DB_USER% -d %DB_NAME% -f "%%f"
)

set PGPASSWORD=
echo Hoan tat!
pause