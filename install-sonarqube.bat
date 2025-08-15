@echo off
echo Installing SonarQube Community Edition...
echo.

:: Create directory
mkdir C:\sonarqube 2>nul

:: Download SonarQube (you'll need to do this manually)
echo Please download SonarQube Community Edition from:
echo https://www.sonarsource.com/products/sonarqube/downloads/
echo.
echo Extract the downloaded ZIP file to: C:\sonarqube
echo.

:: Once extracted, run this:
echo To start SonarQube, run:
echo C:\sonarqube\bin\windows-x86-64\StartSonar.bat
echo.
echo Then wait 2-3 minutes for the server to start
echo Finally, open: http://localhost:9000
pause
