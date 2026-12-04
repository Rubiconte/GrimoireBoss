const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

const DIST_DIR = path.join(__dirname, '..', 'dist');
const INDEX_URL = pathToFileURL(path.join(DIST_DIR, 'index.html')).href;

// Only web links may leave the app; file:, ms-settings:, etc. are refused.
function openIfWebLink(url) {
  try {
    const { protocol } = new URL(url);
    if (protocol === 'https:' || protocol === 'http:') {
      shell.openExternal(url);
    }
  } catch {}
}

function createWindow() {
  // Only the book is visible: no Windows frame, transparent around the cover.
  // The page sizes the book to this window, so keep both in step.
  const win = new BrowserWindow({
    width: 1196,
    height: 780,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    frame: false,
    transparent: true,
    hasShadow: false,
    backgroundColor: '#00000000',
    title: 'Grimoire du Monde des Douze',
    icon: path.join(DIST_DIR, 'icon.ico'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, 'preload.cjs'),
    },
  });

  win.setMenu(null);
  win.loadFile(path.join(DIST_DIR, 'index.html'));

  win.webContents.setWindowOpenHandler(({ url }) => {
    openIfWebLink(url);
    return { action: 'deny' };
  });

  // The window always shows the grimoire: any other navigation goes to the
  // default browser (web links) or is dropped.
  win.webContents.on('will-navigate', (event, url) => {
    if (url.split('#')[0] === INDEX_URL) return;
    event.preventDefault();
    openIfWebLink(url);
  });
}

ipcMain.on('grimoire-window', (event, action) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) return;
  if (action === 'close') win.close();
});

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// A single-window book: closing the grimoire quits the app, on macOS too.
app.on('window-all-closed', () => app.quit());
