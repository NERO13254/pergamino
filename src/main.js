import { app, BrowserWindow, ipcMain } from 'electron';
import fs from 'node:fs';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import { answers, mainDb } from './main/mainDb';
import { readCilindersFromDb } from './main/back/readCilindersFromDb';
import { scrappCilinder } from './main/back/puppetter/scrappCilinder';
import { updateElectronApp } from 'update-electron-app';
import { routerData } from './main/back/routerData/routerData';
import { corroborateDomainWithPuppeter } from './main/back/puppetter/corroborateDomainWithPuppeter';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}
updateElectronApp();

ipcMain.handle('cilinders:read', () => readCilindersFromDb());

ipcMain.handle("readTextFile", async (_event, filePath) => {
  const targetPath = path.resolve(filePath);

  if (!fs.existsSync(targetPath)) {
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, "", "utf8");
  }

  return fs.readFileSync(targetPath, "utf8");
});

ipcMain.handle("saveUbication", async (_event, { filePath, ubications }) => {
  const targetPath = path.resolve(filePath);

  if (fs.existsSync(targetPath)) {
    const stat = fs.statSync(targetPath);
    if (stat.isDirectory()) {
      fs.rmSync(targetPath, { recursive: true, force: true });
    }
  }

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  if (!fs.existsSync(targetPath)) {
    fs.writeFileSync(targetPath, "", "utf8");
  }

  const oldUbications = fs.readFileSync(targetPath, "utf8").split("\n");
  const paramNotIncluded = oldUbications.filter((param) => {
    const paramId = param.split(":")[0];
    return paramId && !ubications.find((data) => data.split(":")[0] === paramId);
  });

  fs.writeFileSync(targetPath, [...ubications, ...paramNotIncluded].join("\n"), "utf8");
  return true;
});

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.

let mainWindow = null;
app.whenReady().then(async () => {


  // crea la tabla en caso de no existir
  await mainDb();
  mainWindow = open_window(MAIN_WINDOW_WEBPACK_ENTRY, MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY);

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
      mainWindow = open_window(MAIN_WINDOW_WEBPACK_ENTRY, MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY);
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


// home
ipcMain.on("seeCilinders" , ()=>{
  open_window(CILINDER_LIST_WEBPACK_ENTRY , CILINDER_LIST_PRELOAD_WEBPACK_ENTRY);
});

ipcMain.on("openProducts" , ()=>{
  open_window(PRODUCTS_WEBPACK_ENTRY , PRODUCTS_PRELOAD_WEBPACK_ENTRY);
});

// ---- ends home

// products
ipcMain.handle("createProudct" , async(e , args)=>{
  return await answers.createProudct(args);
});
ipcMain.handle("readAllProducts" , async(e , args)=>{
  return await answers.readAllProducts();
});
//---- ends prodcuts

ipcMain.on('newCilinder', () => {
  open_window(NEW_CILINDER_WEBPACK_ENTRY, NEW_CILINDER_PRELOAD_WEBPACK_ENTRY, { hideMenu: true });
});

ipcMain.on("openTypeCilinders" , ()=>{
  open_window(TYPE_CILINDERS_WEBPACK_ENTRY, TYPE_CILINDERS_PRELOAD_WEBPACK_ENTRY, { hideMenu: true });
});

ipcMain.on("compromisSheet" , ()=>{
  open_window(COMPROMIS_SHEET_WEBPACK_ENTRY , COMPROMIS_SHEET_PRELOAD_WEBPACK_ENTRY )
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
  open_window(PRINT_ROAD_MAP_WEBPACK_ENTRY, PRINT_ROAD_MAP_PRELOAD_WEBPACK_ENTRY, { hideMenu: true });
});

ipcMain.on("commitmentSheet" , ()=>{
  open_window(PRINT_COMMITMENT_SHEET_WEBPACK_ENTRY, PRINT_COMMITMENT_SHEET_PRELOAD_WEBPACK_ENTRY, { hideMenu: true });
})


ipcMain.handle("readCilinderForCommitmentShet" , async(e , args)=>{
  return await answers.readCilinderForCommitmentShet(args);
});

// compromis shet
ipcMain.handle("searchClient" , async(e , args)=>{
  return await answers.readClientForDni(args);
});
ipcMain.handle("corroborateDomainWithPuppeter" , async(e , args)=>{
  return await corroborateDomainWithPuppeter(args);
});

// print Wafer
ipcMain.on("printWafer" , (e , args)=>{
  open_window(PRINT_WAFER_WEBPACK_ENTRY , PRINT_WAFER_PRELOAD_WEBPACK_ENTRY);
});

function open_window(url, preload, { hideMenu = false } = {}) {
  const window = new BrowserWindow({
    width: 1315,
    height: 700,
    webPreferences: {
      preload,
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  window.webContents.on('preload-error', (_event, preloadPath, error) => {
    console.error(`Falló el preload (${preloadPath}):`, error);
  });

  if (hideMenu) {
    window.setMenu(null);
  }

  window.loadURL(url);
  return window;
}