import { app, BrowserWindow, desktopCapturer, ipcMain, screen } from 'electron';
import path from 'path';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  // Calculate default overlay size: ~1/9 of screen area
  const display = screen.getPrimaryDisplay();
  const { width: sw, height: sh } = display.workAreaSize;
  const area = (sw * sh) / 9;
  const aspect = 16 / 9;
  const winWidth = Math.round(Math.sqrt(area * aspect));
  const winHeight = Math.round(winWidth / aspect);

  mainWindow = new BrowserWindow({
    width: winWidth,
    height: winHeight,
    x: sw - winWidth - 20,
    y: sh - winHeight - 20,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    hasShadow: false,
    resizable: true,
    minWidth: 200,
    minHeight: 150,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    title: 'HowDoWeDrink',
  });

  // Start with click-through enabled on transparent areas
  mainWindow.setIgnoreMouseEvents(true, { forward: true });

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Handle audio stream request from renderer
ipcMain.handle('get-audio-sources', async () => {
  try {
    const sources = await desktopCapturer.getSources({
      types: ['window', 'screen'],
    });
    return sources.map((s) => ({ id: s.id, name: s.name }));
  } catch {
    return [];
  }
});

// Toggle click-through for transparent overlay
ipcMain.on('set-ignore-mouse', (_event, ignore: boolean, forward: boolean) => {
  if (!mainWindow) return;
  mainWindow.setIgnoreMouseEvents(ignore, { forward: forward ?? true });
});

// Move window by delta
ipcMain.on('move-window', (_event, dx: number, dy: number) => {
  if (!mainWindow) return;
  const [x, y] = mainWindow.getPosition();
  mainWindow.setPosition(Math.round(x + dx), Math.round(y + dy));
});

// Get screen size
ipcMain.handle('get-screen-size', () => {
  const display = screen.getPrimaryDisplay();
  return display.workAreaSize;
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
