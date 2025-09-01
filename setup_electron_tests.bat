@echo off
REM =======================================================
REM  Setup script for Electron project: electron-tests
REM  Creates folder structure and initial empty files
REM =======================================================

SET ROOT=electron-tests

REM Create root folder (already exists, but ensure)
mkdir %ROOT%

REM Change into project root
cd %ROOT%

REM Create files in root
type nul > package.json
type nul > tsconfig.json
type nul > tsconfig.node.json
type nul > tsconfig.renderer.json
type nul > vite.config.ts
type nul > postcss.config.cjs
type nul > tailwind.config.ts
type nul > .gitignore

REM Create src structure
mkdir src
mkdir src\main
mkdir src\preload
mkdir src\renderer
mkdir src\shared

REM Create files in subfolders
type nul > src\main\main.ts
type nul > src\preload\preload.ts
type nul > src\renderer\index.html
type nul > src\renderer\main.tsx
type nul > src\renderer\App.tsx
type nul > src\renderer\index.css

echo ======================================================
echo Folder structure and initial files created successfully
echo Location: %cd%
echo ======================================================
pause
