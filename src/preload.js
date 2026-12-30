const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('pergamino', {

  // home renders
  seeCilinders : ()=> ipcRenderer.send('seeCilinders'),

  
  readCilinders: () => ipcRenderer.invoke('readAllCilinders'),
  readOnlyCilinder : (args)=> ipcRenderer.invoke("readOnlyCilinder" , args),
  newCilinder: () => ipcRenderer.send("newCilinder"),
  corroborateCilinderWithPuppetter : (args)=> ipcRenderer.invoke("corroborateCilinderWithPuppetter" , args),
  readNewCilinder : (args)=> ipcRenderer.invoke("readNewCilinder" , args),
  createValve : (args) => ipcRenderer.invoke("createValve" , args),
  updateValve : (args)=> ipcRenderer.invoke("updateValve" , args),
  updateCilinder : (args)=> ipcRenderer.invoke("updateCilinder" ,  args),
  createCilinder : (args)=> ipcRenderer.invoke("createCilinder" , args),
  createPendingCilinderPhoto : (args)=>  ipcRenderer.invoke("createPendingCilinderPhoto" , args),
  readValve : (args)=>ipcRenderer.invoke("readValve" , args),
  refreshCilinderList : () => ipcRenderer.send("refreshCilinderList"),
  onCilinderListRefresh : (callback) => {
    const listener = () => callback();
    ipcRenderer.on("refreshCilinderList", listener);
    return () => ipcRenderer.removeListener("refreshCilinderList", listener);
  },
  getInsideid : ()=> ipcRenderer.invoke("getInsideid"),
  readOnlyCilinderPendingPhoto : (args)=> ipcRenderer.invoke("readOnlyCilinderPendingPhoto", args),
  openTypeCilinders : ()=> ipcRenderer.send("openTypeCilinders"),
  readAllTypeCilinders : ()=> ipcRenderer.invoke("readAllTypeCilinders"),
  readOnlyTypeCilinder : (args)=> ipcRenderer.invoke("readOnlyTypeCilinder" , args),
  updateTypeCilinder : (args)=> ipcRenderer.invoke("updateTypeCilinder" , args),
  delteCilinder : (args)=> ipcRenderer.invoke("delteCilinder" , args),
  createTypeCilinder : (args)=> ipcRenderer.invoke("createTypeCilinder" , args),
  printRoadMap  : ()=> ipcRenderer.send("printRoadMap"),
  readCilinderData : (args)=> ipcRenderer.invoke("readCilinderData" , args),
  commitmentSheet : ()=> ipcRenderer.send("commitmentSheet"),

  // commitmet sheet 
  readCilinderForCommitmentShet: (args) => ipcRenderer.invoke("readCilinderForCommitmentShet", args),
  
  // compromiss sheet 
  compromisSheet : ()=> ipcRenderer.send("compromisSheet"),
  searchClient : (args)=> ipcRenderer.invoke("searchClient" , args),
  corroborateDomainWithPuppeter : (args)=>  ipcRenderer.invoke("corroborateDomainWithPuppeter" , args),
  /*print Wafer*/ printWafer : (args)=> ipcRenderer.send("printWafer" , args),
  readTextFile : (filePath)=> ipcRenderer.invoke("readTextFile" , filePath),
  saveUbication : (filePath, ubications)=> ipcRenderer.invoke("saveUbication" , { filePath, ubications }),

  // products
  openProducts : ()=> ipcRenderer.send("openProducts"),
  createProudct: (args)=> ipcRenderer.invoke("createProudct" , args),
  readAllProducts : (args)=> ipcRenderer.invoke("readAllProducts"),
  freePreload : (args) => ipcRenderer.invoke("consoleAnswer" , args)
  
});


