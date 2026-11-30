@echo off
cd /d "%~dp0"

set MYSQL_EXE="C:\laragon\bin\mysql\mysql-8.4.3-winx64\bin\mysql.exe"
set DB_NAME=auth_db
set DB_PASS=ducdat1609

echo ===== Dang tao Tables =====
for %%f in (mysql\auth\tables\*.sql) do (
    echo Dang chay: %%~nxf
    %MYSQL_EXE% -u root -p%DB_PASS% %DB_NAME% < "%%f"
)

echo ===== Dang tao Relations =====
for %%f in (mysql\auth\relations\*.sql) do (
    echo Dang chay: %%~nxf
    %MYSQL_EXE% -u root -p%DB_PASS% %DB_NAME% < "%%f"
)

pause