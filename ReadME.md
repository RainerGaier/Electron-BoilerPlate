
# Electron Boilerplate

A reusable starter kit for building **Electron + Vite + React + Tailwind + TypeScript** apps with a safe preload bridge and automated scaffolding.

---

## ⚡ Quick Start

```bash
# 1. Clone this boilerplate
git clone https://github.com/RainerGaier/Electron-BoilerPlate.git
cd Electron-BoilerPlate

# 2. Scaffold a new app (replace MyNewApp with your app’s name)
npm run scaffold MyNewApp my-new-app

# 3. Run your new app
cd ../my-new-app
npm install
npm run dev
```

---

## 🚀 Scaffolding New Projects

This boilerplate contains a script that:

* Copies boilerplate files into a new folder
* Replaces tokens (`__APP_NAME__`, `__DESCRIPTION__`, `__PROD_NAME__`)
* Initializes a fresh Git repository (branch `main`, first commit)
* Optionally sets a remote if you provide a URL

Example:

```bash
npm run scaffold MyNewApp my-new-app https://github.com/username/my-new-app.git
cd ../my-new-app
npm install
npm run dev
```

Result:

* `package.json` → `"name": "MyNewApp"`
* `src/` → main, preload, renderer, shared folders
* `.git/` → fresh repo ready to push

---

## 📂 Project Structure

```
src/
  main/      # Electron main process (compiled into dist/main)
  preload/   # Preload bridge (copied into dist/preload)
  renderer/  # React + Vite + Tailwind UI
  shared/    # Shared types
dist/
  main/      # compiled main process
  preload/   # copied preload
  renderer/  # built renderer (after npm run build)
```

---

## ⚙️ Installation & Development

```bash
npm install
npm run dev
```

* `npm run dev` runs Vite (renderer), `tsc --watch` (main), preload copier, and Electron.

Build for distribution:

```bash
npm run build
```

---

## 🌱 Git Initialization

When you scaffold:

1. Old `.git` history is removed
2. New repo initialized (`git init -b main`)
3. First commit created
4. Optional remote added (if passed as third arg)

---

## 🧪 Sample Test App (Calculator)

The boilerplate includes a **demo calculator app** (kWh × Rate = Charge).
Purpose:

* Proves IPC (`renderer → preload → main`) is working
* Shows Tailwind styling
* Confirms build pipeline runs cleanly

Feel free to remove or replace when starting your own app.

---

## 🏷️ Versioning

* `boilerplate-v1` → stable CJS setup, preload copy, scaffold script
* Future tags (`v2`, `v3`, …) will mark packaging support, GIS layers, etc.

---
