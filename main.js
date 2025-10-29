const { app, BrowserWindow } = require('electron')
app.disableHardwareAcceleration();

const createWindow = () => {
  const win = new BrowserWindow({
    icon: __dirname + '/resources/icon.png',
  });
  win.maximize();

  win.loadFile('index.html')
}

app.whenReady().then(() => {
  createWindow()
})