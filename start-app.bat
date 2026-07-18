@echo off
echo ========================================
echo   Punjab College LMS - Starting App
echo ========================================
echo.

echo [1/3] Checking if emulator is running...
adb devices | findstr "emulator" >nul
if %errorlevel% neq 0 (
    echo.
    echo ERROR: No Android emulator detected!
    echo.
    echo Please start an Android emulator first:
    echo 1. Open Android Studio
    echo 2. Go to Virtual Device Manager
    echo 3. Click Play button on any emulator
    echo 4. Wait for it to fully boot
    echo 5. Then run this script again
    echo.
    pause
    exit /b 1
)

echo Emulator found! ✓
echo.

echo [2/3] Starting Metro Bundler...
start "Metro Bundler" cmd /k "npm start"
timeout /t 5 >nul
echo Metro Bundler started! ✓
echo.

echo [3/3] Building and installing app...
echo This may take 3-5 minutes on first run...
echo.
npm run android

echo.
echo ========================================
echo   App should now be running!
echo ========================================
echo.
echo Login with:
echo   Email: student@pgc.edu.pk
echo   Password: demo123
echo.
pause
