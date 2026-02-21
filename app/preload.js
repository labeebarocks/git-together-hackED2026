const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  navigate: (page) => ipcRenderer.invoke("navigate", page),
  signup: (payload) => ipcRenderer.invoke("signup", payload),
  startSession: (options) => ipcRenderer.invoke('start-session', options),
});