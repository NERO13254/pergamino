import { app, BrowserWindow, ipcMain } from 'electron';
import started from 'electron-squirrel-startup';
import { answers, mainDb } from './main/mainDb';
import { readCilindersFromDb } from './main/back/readCilindersFromDb';
import { scrappCilinder } from './main/back/puppetter/scrappCilinder';
import { updateElectronApp } from 'update-electron-app';
import { routerData } from './main/back/routerData/routerData';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}
updateElectronApp();

ipcMain.handle('cilinders:read', () => readCilindersFromDb());

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1315,
    height: 700,
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  mainWindow.webContents.on('preload-error', (_event, preloadPath, error) => {
    console.error(`Falló el preload (${preloadPath}):`, error);
  });

  // and load the index.html of the app.
  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);

  // Open the DevTools.
  //mainWindow.webContents.openDevTools();
  return mainWindow;
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.

let mainWindow = null;
app.whenReady().then(async () => {


  // crea la tabla en caso de no existir
  await mainDb();
  mainWindow = createWindow();

  // inicia el servidor
  const appData = app.getPath('userData');
  const expressServer = await routerData(appData);
  const port = 3000;
  const onServerListening = () => {
    console.log(`server corriendo en puerto ${port}`);
  };

  expressServer.listen(port, onServerListening);

  

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      mainWindow = createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.

ipcMain.on('newCilinder', () => {
  openNewCilinderWindow();
});

ipcMain.on("openTypeCilinders" , ()=>{
  openTypeCilindersWindow();
});

ipcMain.handle("readAllCilinders" , async()=>{
  return await answers.readCilinders();
});

ipcMain.handle("readOnlyCilinder" , async(e , args)=>{
  return await answers.readOnlyCilinder( args);
});

ipcMain.handle("corroborateCilinderWithPuppetter" , async(e , args)=>{
  return await scrappCilinder(args);
});

ipcMain.handle("readNewCilinder" , async(e ,args)=>{
  return await answers.readNewCilinder(args)
});

ipcMain.handle("createValve" , async( e, args)=>{
  return await answers.createValve(args);
});

ipcMain.handle("updateValve" , async(e, args)=>{
  return await answers.updateValve(args);
});

ipcMain.handle("updateCilinder" , async(e, args)=>{
  return await answers.updateCilinder(args);
});

ipcMain.handle("createCilinder" , async(e , args)=>{
  return answers.createCilinder(args);
})
ipcMain.handle("readValve" , async(e , args)=>{
  return await answers.readValve(args);
});

ipcMain.handle("createPendingCilinderPhoto" , async(e , args)=>{
  return answers.createPendingCilinderPhoto(args);
});

ipcMain.handle("getInsideid" , async()=>{
  return await answers.readInsideid();
});

ipcMain.handle("readOnlyCilinderPendingPhoto" , async(e , args)=>{
  return await answers.readOnlyCilinderPendingPhoto(args);
});

ipcMain.handle("readAllTypeCilinders" , async()=>{
  return await answers.readAllTypeCilinders();
});

ipcMain.on("refreshCilinderList" , ()=>{
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send("refreshCilinderList");
  }
});

ipcMain.handle("readOnlyTypeCilinder" , async(e , args)=>{
  return await answers.readOnlyTypeCilinder(args);
})

ipcMain.handle("updateTypeCilinder" , async(e , args)=>{
  return await answers.updateTypeCilinder(args);
})

ipcMain.handle("delteCilinder" , async(e , args)=>{
  return await answers.delteTypeCilinder(args);
})
ipcMain.handle("createTypeCilinder" , async(e , args)=>{
  console.log("entro en el main")
  return await answers.createTypeCilinder(args);
});

ipcMain.handle("readCilinderData" , async(e , args)=>{
  console.log(args);
  return await answers.readCilinderData(args);
});

ipcMain.on("printRoadMap" ,  ()=>{
  openPrintRoadMapWindow();
});

ipcMain.on("commitmentSheet" , ()=>{
  openCommitmentSheet();
})

ipcMain.handle("readCilinderForCommitmentShet" , async(e , args)=>{
  return await answers.readCilinderForCommitmentShet(args);
});



//private helpers
function openNewCilinderWindow() {
  const win = new BrowserWindow({
    width: 1315,
    height: 700,
    webPreferences: {
      preload: NEW_CILINDER_PRELOAD_WEBPACK_ENTRY,
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  //win.setMenu(null);
  win.loadURL(NEW_CILINDER_WEBPACK_ENTRY);
  //win.webContents.openDevTools();
  return win;
}

function openTypeCilindersWindow() {
  const win = new BrowserWindow({
    width: 1315,
    height: 700,
    webPreferences: {
      preload: TYPE_CILINDERS_PRELOAD_WEBPACK_ENTRY,
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.setMenu(null);
  win.loadURL(TYPE_CILINDERS_WEBPACK_ENTRY);
  //win.webContents.openDevTools();
  return win;
}

function openPrintRoadMapWindow() {
  const win = new BrowserWindow({
    width: 1315,
    height: 700,
    webPreferences: {
      preload: PRINT_ROAD_MAP_PRELOAD_WEBPACK_ENTRY,
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.setMenu(null);
  win.loadURL(PRINT_ROAD_MAP_WEBPACK_ENTRY);
 // win.webContents.openDevTools();
  return win;
}

function openCommitmentSheet(){
  const win = new BrowserWindow({
    width: 1315,
    height: 700,
    webPreferences: {
      preload: PRINT_COMMITMENT_SHEET_PRELOAD_WEBPACK_ENTRY,
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.setMenu(null);
  win.loadURL(PRINT_COMMITMENT_SHEET_WEBPACK_ENTRY);
  //win.webContents.openDevTools();
  return win;
}