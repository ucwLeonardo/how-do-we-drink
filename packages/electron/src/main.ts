import { app, BrowserWindow, ipcMain, desktopCapturer } from 'electron';
import { join } from 'path';

let mainWindow: BrowserWindow | null = null;

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 450,
    height: 600,
    resizable: true,
    title: 'HowDoWeDrink',
    backgroundColor: '#1a1a2e',
    webPreferences: {
      preload: join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // In dev, load from vite dev server; in prod, load built file
  if (process.env['VITE_DEV_SERVER_URL']) {
    mainWindow.loadURL(process.env['VITE_DEV_SERVER_URL']);
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// IPC: desktop audio capture
ipcMain.handle('get-desktop-audio-sources', async () => {
  const sources = await desktopCapturer.getSources({
    types: ['window', 'screen'],
    fetchWindowIcons: false,
  });

  return sources.map((s) => ({
    id: s.id,
    name: s.name,
  }));
});

ipcMain.handle('get-desktop-audio-stream-id', async () => {
  const sources = await desktopCapturer.getSources({ types: ['screen'] });
  if (sources.length > 0) {
    return sources[0].id;
  }
  return null;
});

// IPC: forward messages between main and renderer
ipcMain.on('renderer-message', (_event, message) => {
  // Handle messages from renderer (e.g., state updates, commands)
  console.log('[Main] Received:', message);
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
