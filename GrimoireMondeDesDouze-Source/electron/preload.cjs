// Bridge for the frameless window: the wax seal on the book asks the main
// process to close the grimoire.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('grimoireWindow', {
  close: () => ipcRenderer.send('grimoire-window', 'close'),
});
