const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("path");

const widgetHtml = path.join(app.isPackaged ? process.resourcesPath : path.dirname(__dirname), "weekly-todo.html");

let widgetWindow;
let alwaysOnTop = false;

function createWidgetWindow() {
  const workArea = screen.getPrimaryDisplay().workArea;
  const width = 460;
  const height = 640;

  widgetWindow = new BrowserWindow({
    width,
    height,
    x: Math.max(workArea.x + 24, workArea.x + workArea.width - width - 48),
    y: Math.min(workArea.y + 148, workArea.y + Math.max(0, workArea.height - height)),
    minWidth: 240,
    minHeight: 180,
    frame: false,
    transparent: false,
    backgroundColor: "#252b35",
    thickFrame: true,
    hasShadow: false,
    resizable: true,
    movable: true,
    show: false,
    title: "DeskTodo",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false
    }
  });

  widgetWindow.setMenuBarVisibility(false);
  widgetWindow.loadFile(widgetHtml);
  widgetWindow.once("ready-to-show", () => widgetWindow.show());
  widgetWindow.on("closed", () => {
    widgetWindow = null;
  });
}

app.whenReady().then(createWidgetWindow);

app.on("window-all-closed", () => {
  app.quit();
});

ipcMain.on("widget:minimize", () => {
  widgetWindow?.minimize();
});

ipcMain.on("widget:close", () => {
  widgetWindow?.close();
});

ipcMain.handle("widget:toggleAlwaysOnTop", () => {
  if (!widgetWindow) return false;
  alwaysOnTop = !alwaysOnTop;
  widgetWindow.setAlwaysOnTop(alwaysOnTop, "floating");
  return alwaysOnTop;
});
