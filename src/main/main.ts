import { app, BrowserWindow, ipcMain } from 'electron'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// const __filename = fileURLToPath(import.meta.url)
// const __dirname = path.dirname(__filename)
const isDev = !app.isPackaged

function createWindow() {
    const win = new BrowserWindow({
        width: 900,
        height: 700,
        webPreferences: {
            preload: isDev
                ? path.join(process.cwd(), 'src/preload/preload.js') // DEV: load directly from src
                : path.join(__dirname, '../preload/preload.js'),     // PROD: from dist
            contextIsolation: true,
            nodeIntegration: false
        }
    })

    const devUrl = process.env.VITE_DEV_SERVER_URL
    if (isDev && devUrl) {
        console.log('[main] loading dev URL:', devUrl)
        win.loadURL(devUrl)
    } else {
        const prodIndex = path.join(__dirname, '../../dist/renderer/index.html')
        console.log('[main] loading prod file:', prodIndex)
        win.loadFile(prodIndex)
    }
}


app.whenReady().then(() => {
    createWindow()
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})

// IPC handler
ipcMain.handle('calculate-charge', (_event, { kwh, rate }) => {
    console.log('[main] calculate-charge called with:', { kwh, rate })
    const calc = Number(kwh) * Number(rate)
    const formatted = new Intl.NumberFormat('en-ZA', {
        style: 'currency',
        currency: 'ZAR'
    }).format(calc)
    console.log('[main] returning result:', formatted)
    return formatted
})
