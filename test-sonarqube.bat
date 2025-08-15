@echo off
echo Testing SonarQube connection...
echo.

:: Test if port 9000 is accessible
powershell -command "Test-NetConnection -ComputerName localhost -Port 9000"

if %errorlevel% == 0 (
    echo SonarQube server is running!
    echo You can now run: sonar-scanner
) else (
    echo SonarQube server is NOT running
    echo Please start SonarQube first
    echo Run: C:\sonarqube\bin\windows-x86-64\StartSonar.bat
)
pause
