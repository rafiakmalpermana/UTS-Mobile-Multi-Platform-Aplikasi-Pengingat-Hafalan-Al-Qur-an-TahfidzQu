@echo off
echo =====================================================================
echo   TAHFIZHQU - SETUP DAN JALANKAN DI EXPO GO SDK 58
echo   Rafi Akmal Permana (2430511065) - TI 5B UMMI
echo =====================================================================
echo.
echo [1/2] Memeriksa dan menyesuaikan dependensi Expo...
if not exist "node_modules" (
  call npm install
  if errorlevel 1 goto install_failed
)
call npx expo install --fix
if errorlevel 1 goto install_failed
echo.
echo [2/2] Memulai server Expo Go v58...
call npx expo start -c
if errorlevel 1 goto start_failed
pause
exit /b 0

:install_failed
echo.
echo Instalasi dependensi gagal. Tutup server Expo lain yang masih berjalan, lalu coba lagi.
pause
exit /b 1

:start_failed
echo.
echo Server Expo gagal dijalankan. Periksa pesan error di atas.
pause
exit /b 1
