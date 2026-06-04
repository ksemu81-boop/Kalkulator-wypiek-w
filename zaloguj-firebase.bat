@echo off
title Logowanie do Firebase - Kalkulator Wypiekow
echo =======================================================
echo LOGOWANIE DO KONTA FIREBASE
echo =======================================================
echo.
echo Za chwile otworzy sie okno przegladarki.
echo Zaloguj sie w nim na swoje konto Google (powiazane z Firebase).
echo.
echo =======================================================
echo.
call npx -p firebase-tools firebase login
echo.
echo.
echo =======================================================
echo Sukces! Udalo sie zalogowac. 
echo Mozesz juz zamknac to czarne okno i wrocic do czatu.
echo =======================================================
pause
