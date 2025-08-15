@echo off
echo Starting SonarQube with Docker...
docker run -d --name sonarqube -p 9000:9000 sonarqube:latest
echo.
echo Waiting for SonarQube to start...
timeout /t 30
echo.
echo Open http://localhost:9000 in your browser
pause
