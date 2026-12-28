/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/preload.js"
/*!************************!*\
  !*** ./src/preload.js ***!
  \************************/
(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

eval("{const { contextBridge, ipcRenderer } = __webpack_require__(/*! electron */ \"electron\");\r\n\r\ncontextBridge.exposeInMainWorld('pergamino', {\r\n\r\n  // home renders\r\n  seeCilinders : ()=> ipcRenderer.send('seeCilinders'),\r\n\r\n  \r\n  readCilinders: () => ipcRenderer.invoke('readAllCilinders'),\r\n  readOnlyCilinder : (args)=> ipcRenderer.invoke(\"readOnlyCilinder\" , args),\r\n  newCilinder: () => ipcRenderer.send(\"newCilinder\"),\r\n  corroborateCilinderWithPuppetter : (args)=> ipcRenderer.invoke(\"corroborateCilinderWithPuppetter\" , args),\r\n  readNewCilinder : (args)=> ipcRenderer.invoke(\"readNewCilinder\" , args),\r\n  createValve : (args) => ipcRenderer.invoke(\"createValve\" , args),\r\n  updateValve : (args)=> ipcRenderer.invoke(\"updateValve\" , args),\r\n  updateCilinder : (args)=> ipcRenderer.invoke(\"updateCilinder\" ,  args),\r\n  createCilinder : (args)=> ipcRenderer.invoke(\"createCilinder\" , args),\r\n  createPendingCilinderPhoto : (args)=>  ipcRenderer.invoke(\"createPendingCilinderPhoto\" , args),\r\n  readValve : (args)=>ipcRenderer.invoke(\"readValve\" , args),\r\n  refreshCilinderList : () => ipcRenderer.send(\"refreshCilinderList\"),\r\n  onCilinderListRefresh : (callback) => {\r\n    const listener = () => callback();\r\n    ipcRenderer.on(\"refreshCilinderList\", listener);\r\n    return () => ipcRenderer.removeListener(\"refreshCilinderList\", listener);\r\n  },\r\n  getInsideid : ()=> ipcRenderer.invoke(\"getInsideid\"),\r\n  readOnlyCilinderPendingPhoto : (args)=> ipcRenderer.invoke(\"readOnlyCilinderPendingPhoto\", args),\r\n  openTypeCilinders : ()=> ipcRenderer.send(\"openTypeCilinders\"),\r\n  readAllTypeCilinders : ()=> ipcRenderer.invoke(\"readAllTypeCilinders\"),\r\n  readOnlyTypeCilinder : (args)=> ipcRenderer.invoke(\"readOnlyTypeCilinder\" , args),\r\n  updateTypeCilinder : (args)=> ipcRenderer.invoke(\"updateTypeCilinder\" , args),\r\n  delteCilinder : (args)=> ipcRenderer.invoke(\"delteCilinder\" , args),\r\n  createTypeCilinder : (args)=> ipcRenderer.invoke(\"createTypeCilinder\" , args),\r\n  printRoadMap  : ()=> ipcRenderer.send(\"printRoadMap\"),\r\n  readCilinderData : (args)=> ipcRenderer.invoke(\"readCilinderData\" , args),\r\n  commitmentSheet : ()=> ipcRenderer.send(\"commitmentSheet\"),\r\n\r\n  // commitmet sheet \r\n  readCilinderForCommitmentShet: (args) => ipcRenderer.invoke(\"readCilinderForCommitmentShet\", args),\r\n  \r\n  // compromiss sheet \r\n  compromisSheet : ()=> ipcRenderer.send(\"compromisSheet\"),\r\n  searchClient : (args)=> ipcRenderer.invoke(\"searchClient\" , args),\r\n  corroborateDomainWithPuppeter : (args)=>  ipcRenderer.invoke(\"corroborateDomainWithPuppeter\" , args),\r\n  /*print Wafer*/ printWafer : (args)=> ipcRenderer.send(\"printWafer\" , args),\r\n  readTextFile : (filePath)=> ipcRenderer.invoke(\"readTextFile\" , filePath),\r\n  saveUbication : (filePath, ubications)=> ipcRenderer.invoke(\"saveUbication\" , { filePath, ubications }),\r\n\r\n  // products\r\n  openProducts : ()=> ipcRenderer.send(\"openProducts\"),\r\n  createProudct: (args)=> ipcRenderer.invoke(\"createProudct\" , args),\r\n  readAllProducts : (args)=> ipcRenderer.invoke(\"readAllProducts\")\r\n  \r\n});\r\n\r\n\r\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvcHJlbG9hZC5qcyIsIm1hcHBpbmdzIjoiQUFBQSxRQUFRLDZCQUE2QixFQUFFLG1CQUFPLENBQUMsMEJBQVU7QUFDekQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxrRkFBa0Ysc0JBQXNCO0FBQ3hHO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLENBQUM7QUFDRDtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcGVyZ2FtaW5vLy4vc3JjL3ByZWxvYWQuanM/NmU0MCJdLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCB7IGNvbnRleHRCcmlkZ2UsIGlwY1JlbmRlcmVyIH0gPSByZXF1aXJlKCdlbGVjdHJvbicpO1xyXG5cclxuY29udGV4dEJyaWRnZS5leHBvc2VJbk1haW5Xb3JsZCgncGVyZ2FtaW5vJywge1xyXG5cclxuICAvLyBob21lIHJlbmRlcnNcclxuICBzZWVDaWxpbmRlcnMgOiAoKT0+IGlwY1JlbmRlcmVyLnNlbmQoJ3NlZUNpbGluZGVycycpLFxyXG5cclxuICBcclxuICByZWFkQ2lsaW5kZXJzOiAoKSA9PiBpcGNSZW5kZXJlci5pbnZva2UoJ3JlYWRBbGxDaWxpbmRlcnMnKSxcclxuICByZWFkT25seUNpbGluZGVyIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwicmVhZE9ubHlDaWxpbmRlclwiICwgYXJncyksXHJcbiAgbmV3Q2lsaW5kZXI6ICgpID0+IGlwY1JlbmRlcmVyLnNlbmQoXCJuZXdDaWxpbmRlclwiKSxcclxuICBjb3Jyb2JvcmF0ZUNpbGluZGVyV2l0aFB1cHBldHRlciA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcImNvcnJvYm9yYXRlQ2lsaW5kZXJXaXRoUHVwcGV0dGVyXCIgLCBhcmdzKSxcclxuICByZWFkTmV3Q2lsaW5kZXIgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJyZWFkTmV3Q2lsaW5kZXJcIiAsIGFyZ3MpLFxyXG4gIGNyZWF0ZVZhbHZlIDogKGFyZ3MpID0+IGlwY1JlbmRlcmVyLmludm9rZShcImNyZWF0ZVZhbHZlXCIgLCBhcmdzKSxcclxuICB1cGRhdGVWYWx2ZSA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInVwZGF0ZVZhbHZlXCIgLCBhcmdzKSxcclxuICB1cGRhdGVDaWxpbmRlciA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInVwZGF0ZUNpbGluZGVyXCIgLCAgYXJncyksXHJcbiAgY3JlYXRlQ2lsaW5kZXIgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJjcmVhdGVDaWxpbmRlclwiICwgYXJncyksXHJcbiAgY3JlYXRlUGVuZGluZ0NpbGluZGVyUGhvdG8gOiAoYXJncyk9PiAgaXBjUmVuZGVyZXIuaW52b2tlKFwiY3JlYXRlUGVuZGluZ0NpbGluZGVyUGhvdG9cIiAsIGFyZ3MpLFxyXG4gIHJlYWRWYWx2ZSA6IChhcmdzKT0+aXBjUmVuZGVyZXIuaW52b2tlKFwicmVhZFZhbHZlXCIgLCBhcmdzKSxcclxuICByZWZyZXNoQ2lsaW5kZXJMaXN0IDogKCkgPT4gaXBjUmVuZGVyZXIuc2VuZChcInJlZnJlc2hDaWxpbmRlckxpc3RcIiksXHJcbiAgb25DaWxpbmRlckxpc3RSZWZyZXNoIDogKGNhbGxiYWNrKSA9PiB7XHJcbiAgICBjb25zdCBsaXN0ZW5lciA9ICgpID0+IGNhbGxiYWNrKCk7XHJcbiAgICBpcGNSZW5kZXJlci5vbihcInJlZnJlc2hDaWxpbmRlckxpc3RcIiwgbGlzdGVuZXIpO1xyXG4gICAgcmV0dXJuICgpID0+IGlwY1JlbmRlcmVyLnJlbW92ZUxpc3RlbmVyKFwicmVmcmVzaENpbGluZGVyTGlzdFwiLCBsaXN0ZW5lcik7XHJcbiAgfSxcclxuICBnZXRJbnNpZGVpZCA6ICgpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiZ2V0SW5zaWRlaWRcIiksXHJcbiAgcmVhZE9ubHlDaWxpbmRlclBlbmRpbmdQaG90byA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInJlYWRPbmx5Q2lsaW5kZXJQZW5kaW5nUGhvdG9cIiwgYXJncyksXHJcbiAgb3BlblR5cGVDaWxpbmRlcnMgOiAoKT0+IGlwY1JlbmRlcmVyLnNlbmQoXCJvcGVuVHlwZUNpbGluZGVyc1wiKSxcclxuICByZWFkQWxsVHlwZUNpbGluZGVycyA6ICgpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwicmVhZEFsbFR5cGVDaWxpbmRlcnNcIiksXHJcbiAgcmVhZE9ubHlUeXBlQ2lsaW5kZXIgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJyZWFkT25seVR5cGVDaWxpbmRlclwiICwgYXJncyksXHJcbiAgdXBkYXRlVHlwZUNpbGluZGVyIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwidXBkYXRlVHlwZUNpbGluZGVyXCIgLCBhcmdzKSxcclxuICBkZWx0ZUNpbGluZGVyIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiZGVsdGVDaWxpbmRlclwiICwgYXJncyksXHJcbiAgY3JlYXRlVHlwZUNpbGluZGVyIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiY3JlYXRlVHlwZUNpbGluZGVyXCIgLCBhcmdzKSxcclxuICBwcmludFJvYWRNYXAgIDogKCk9PiBpcGNSZW5kZXJlci5zZW5kKFwicHJpbnRSb2FkTWFwXCIpLFxyXG4gIHJlYWRDaWxpbmRlckRhdGEgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJyZWFkQ2lsaW5kZXJEYXRhXCIgLCBhcmdzKSxcclxuICBjb21taXRtZW50U2hlZXQgOiAoKT0+IGlwY1JlbmRlcmVyLnNlbmQoXCJjb21taXRtZW50U2hlZXRcIiksXHJcblxyXG4gIC8vIGNvbW1pdG1ldCBzaGVldCBcclxuICByZWFkQ2lsaW5kZXJGb3JDb21taXRtZW50U2hldDogKGFyZ3MpID0+IGlwY1JlbmRlcmVyLmludm9rZShcInJlYWRDaWxpbmRlckZvckNvbW1pdG1lbnRTaGV0XCIsIGFyZ3MpLFxyXG4gIFxyXG4gIC8vIGNvbXByb21pc3Mgc2hlZXQgXHJcbiAgY29tcHJvbWlzU2hlZXQgOiAoKT0+IGlwY1JlbmRlcmVyLnNlbmQoXCJjb21wcm9taXNTaGVldFwiKSxcclxuICBzZWFyY2hDbGllbnQgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJzZWFyY2hDbGllbnRcIiAsIGFyZ3MpLFxyXG4gIGNvcnJvYm9yYXRlRG9tYWluV2l0aFB1cHBldGVyIDogKGFyZ3MpPT4gIGlwY1JlbmRlcmVyLmludm9rZShcImNvcnJvYm9yYXRlRG9tYWluV2l0aFB1cHBldGVyXCIgLCBhcmdzKSxcclxuICAvKnByaW50IFdhZmVyKi8gcHJpbnRXYWZlciA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLnNlbmQoXCJwcmludFdhZmVyXCIgLCBhcmdzKSxcclxuICByZWFkVGV4dEZpbGUgOiAoZmlsZVBhdGgpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwicmVhZFRleHRGaWxlXCIgLCBmaWxlUGF0aCksXHJcbiAgc2F2ZVViaWNhdGlvbiA6IChmaWxlUGF0aCwgdWJpY2F0aW9ucyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJzYXZlVWJpY2F0aW9uXCIgLCB7IGZpbGVQYXRoLCB1YmljYXRpb25zIH0pLFxyXG5cclxuICAvLyBwcm9kdWN0c1xyXG4gIG9wZW5Qcm9kdWN0cyA6ICgpPT4gaXBjUmVuZGVyZXIuc2VuZChcIm9wZW5Qcm9kdWN0c1wiKSxcclxuICBjcmVhdGVQcm91ZGN0OiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJjcmVhdGVQcm91ZGN0XCIgLCBhcmdzKSxcclxuICByZWFkQWxsUHJvZHVjdHMgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJyZWFkQWxsUHJvZHVjdHNcIilcclxuICBcclxufSk7XHJcblxyXG5cclxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/preload.js\n\n}");

/***/ },

/***/ "electron"
/*!***************************!*\
  !*** external "electron" ***!
  \***************************/
(module) {

"use strict";
module.exports = require("electron");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/preload.js");
/******/ 	
/******/ })()
;