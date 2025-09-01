const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  calculate: async (kwh, rate) => {
    console.log('[preload] invoking calculate-charge with', { kwh, rate })
    const res = await ipcRenderer.invoke('calculate-charge', { kwh, rate })
    console.log('[preload] got result from main:', res)
    return res
  },
  ping: () => 'pong'
})
