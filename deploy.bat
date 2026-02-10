@echo off
REM DinoVentures Deployment Script for Windows
REM This script helps you deploy the application to various platforms

echo.
echo DinoVentures Video Player - Deployment Helper
echo ================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Node.js is not installed. Please install Node.js 18+ first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js detected
echo.

REM Menu
echo Choose deployment platform:
echo 1^) Vercel ^(Recommended^)
echo 2^) Netlify
echo 3^) Build for manual deployment
echo 4^) Exit
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" goto vercel
if "%choice%"=="2" goto netlify
if "%choice%"=="3" goto build
if "%choice%"=="4" goto end
goto invalid

:vercel
echo.
echo Deploying to Vercel...
echo.

REM Check if vercel is installed
where vercel >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Installing Vercel CLI...
    call npm install -g vercel
)

echo Logging in to Vercel...
call vercel login

echo Deploying...
call vercel --prod

echo.
echo Deployment complete!
goto end

:netlify
echo.
echo Deploying to Netlify...
echo.

REM Check if netlify is installed
where netlify >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Installing Netlify CLI...
    call npm install -g netlify-cli
)

echo Building project...
call npm run build

echo Logging in to Netlify...
call netlify login

echo Deploying...
call netlify deploy --prod --dir=dist

echo.
echo Deployment complete!
goto end

:build
echo.
echo Building project for manual deployment...
echo.

call npm run build

echo.
echo Build complete!
echo Build files are in the 'dist' folder
echo.
echo Upload the contents of the 'dist' folder to:
echo   - Any static hosting service
echo   - FTP/SFTP server
echo   - AWS S3
echo   - GitHub Pages
echo   - etc.
goto end

:invalid
echo Invalid choice. Please run the script again.
goto end

:end
echo.
echo For more deployment options, see DEPLOYMENT.md
echo.
pause
