@echo off
echo ========================================
echo GitHub Push Script
echo ========================================
echo.

REM Check if git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git is not installed or not in PATH
    echo.
    echo Please install Git from: https://git-scm.com/download/win
    echo Or use GitHub Desktop: https://desktop.github.com/
    echo.
    pause
    exit /b 1
)

echo Initializing Git repository...
git init

echo Adding files...
git add .

echo Committing changes...
git commit -m "Initial commit: Construction Planning System with AI integration"

echo Adding remote repository...
git remote add origin https://github.com/udaykiran2506/Construction-Planning-System.git

echo Setting main branch...
git branch -M main

echo.
echo ========================================
echo Ready to push to GitHub!
echo ========================================
echo.
echo You will need to authenticate with GitHub.
echo Please enter your GitHub credentials when prompted.
echo.
pause

echo Pushing to GitHub...
git push -u origin main

echo.
echo ========================================
echo Done! Check your repository at:
echo https://github.com/udaykiran2506/Construction-Planning-System
echo ========================================
pause
