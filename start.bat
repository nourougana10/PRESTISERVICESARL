@echo off
title Lancement du Projet PRESTISERVICE SARL
color 0A
cls

echo =======================================================
echo    DEMARRAGE DU PROJET : PRESTISERVICE SARL
echo =======================================================
echo.

:: 1. Lancement du serveur local (XAMPP - Apache et MySQL)
echo [1/3] Demarrage des services XAMPP...
start "" "C:\xampp\xampp-control.exe"
:: Note: Selon votre configuration, XAMPP peut necessiter un lancement manuel des services.

:: 2. Ouverture du dossier du projet dans VS Code
echo [2/3] Ouverture de VS Code...
cd /d "C:\xampp\htdocs\prestiservice"
start code .

:: 3. Ouverture du site dans le navigateur par defaut
echo [3/3] Ouverture du site dans le navigateur...
timeout /t 3 /nobreak > nul
start http://localhost/prestiservice/index.html

echo.
echo =======================================================
echo    TOUT EST PRET ! BON TRAVAIL.
echo =======================================================
pause