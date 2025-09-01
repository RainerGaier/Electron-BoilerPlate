# electron-tests


A learning project to build desktop apps with **Electron + Vite + React + TypeScript + Tailwind**.


## Goals
- Stage-by-stage learning with strict layering:
- `src/main` – Electron main (Node)
- `src/preload` – secure bridge (IPC, contextIsolation)
- `src/renderer` – React UI (Vite)
- Start with a simple calculator form (kWh × Rate) using a Node backend via IPC.
- Later, extend to a SA map layer for municipal electricity tariffs and location selection.


## Dev
```bash
npm install
npm run dev