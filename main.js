const { app, BrowserWindow, shell, screen } = require('electron');
const path = require('path');

const APP_FILE = path.join(__dirname, 'index.html');

// Customer display: the 2nd screen if connected, otherwise the main screen
function displayWindowOptions() {
  const primary = screen.getPrimaryDisplay();
  const other = screen.getAllDisplays().find(d => d.id !== primary.id);
  const target = other || primary;
  return {
    width: 480,
    height: 800,
    x: target.bounds.x + 40,
    y: target.bounds.y + 40,
    title: 'Bela Shoes - Customer display',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true }
  };
}

function isLocalApp(url) {
  return url.startsWith('file:');
}

function createMainWindow() {
  // Laptop ki screen ke hisaab se size (taskbar chhod kar), phir maximize
  const work = screen.getPrimaryDisplay().workAreaSize;
  const win = new BrowserWindow({
    width: Math.min(1600, work.width),
    height: Math.min(900, work.height),
    minWidth: 960,
    minHeight: 600,
    title: 'Bela Shoes',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true }
  });

  win.loadFile(APP_FILE);
  win.maximize();

  // "Phone screen kholen" opens the customer display window (same app file)
  // WhatsApp / sms: / upi: links open in the default app outside
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isLocalApp(url)) {
      return { action: 'allow', overrideBrowserWindowOptions: displayWindowOptions() };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    if (!isLocalApp(url)) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });
}

app.whenReady().then(createMainWindow);

app.on('window-all-closed', () => {
  app.quit();
});
