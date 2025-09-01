import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('api', {
    calculate: async (kwh: number, rate: number) => {
        console.log('[preload] invoking calculate-charge with', { kwh, rate })
        const res = await ipcRenderer.invoke('calculate-charge', { kwh, rate })
        console.log('[preload] got result from main:', res)
        return res
    },
    ping: () => 'pong'
})

declare global {
    interface Window {
        api: {
            calculate: (kwh: number, rate: number) => Promise<string>
            ping: () => string
        }
    }
}
