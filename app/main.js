const { app, BrowserWindow, powerMonitor } = require('electron/main')

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,

    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  })

  win.loadFile('index.html')

  // Detect idle activity
  setInterval(() => {
    const idleTime = powerMonitor.getSystemIdleTime();  // In seconds
    win.webContents.send('idle-time', idleTime);
  }, 1000);
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})