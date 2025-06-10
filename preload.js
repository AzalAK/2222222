const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  sendMessage: (data) => ipcRenderer.invoke('send-message', data),
  onDisplayCode: (callback) => ipcRenderer.on('display-code', (_, code) => callback(code))
});
