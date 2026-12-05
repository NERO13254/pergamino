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

eval("{const { contextBridge, ipcRenderer } = __webpack_require__(/*! electron */ \"electron\");\r\n\r\ncontextBridge.exposeInMainWorld('pergamino', {\r\n  readCilinders: () => ipcRenderer.invoke('readAllCilinders'),\r\n  readOnlyCilinder : (args)=> ipcRenderer.invoke(\"readOnlyCilinder\" , args),\r\n  newCilinder: () => ipcRenderer.send(\"newCilinder\"),\r\n  corroborateCilinderWithPuppetter : (args)=> ipcRenderer.invoke(\"corroborateCilinderWithPuppetter\" , args),\r\n  readNewCilinder : (args)=> ipcRenderer.invoke(\"readNewCilinder\" , args),\r\n  createValve : (args) => ipcRenderer.invoke(\"createValve\" , args),\r\n  updateValve : (args)=> ipcRenderer.invoke(\"updateValve\" , args),\r\n  updateCilinder : (args)=> ipcRenderer.invoke(\"updateCilinder\" ,  args),\r\n  createCilinder : (args)=> ipcRenderer.invoke(\"createCilinder\" , args),\r\n  createPendingCilinderPhoto : (args)=>  ipcRenderer.invoke(\"createPendingCilinderPhoto\" , args),\r\n  readValve : (args)=>ipcRenderer.invoke(\"readValve\" , args),\r\n  refreshCilinderList : () => ipcRenderer.send(\"refreshCilinderList\"),\r\n  onCilinderListRefresh : (callback) => {\r\n    const listener = () => callback();\r\n    ipcRenderer.on(\"refreshCilinderList\", listener);\r\n    return () => ipcRenderer.removeListener(\"refreshCilinderList\", listener);\r\n  },\r\n  getInsideid : ()=> ipcRenderer.invoke(\"getInsideid\"),\r\n  readOnlyCilinderPendingPhoto : (args)=> ipcRenderer.invoke(\"readOnlyCilinderPendingPhoto\", args),\r\n  openTypeCilinders : ()=> ipcRenderer.send(\"openTypeCilinders\"),\r\n  readAllTypeCilinders : ()=> ipcRenderer.invoke(\"readAllTypeCilinders\"),\r\n  readOnlyTypeCilinder : (args)=> ipcRenderer.invoke(\"readOnlyTypeCilinder\" , args),\r\n  updateTypeCilinder : (args)=> ipcRenderer.invoke(\"updateTypeCilinder\" , args),\r\n  delteCilinder : (args)=> ipcRenderer.invoke(\"delteCilinder\" , args),\r\n  createTypeCilinder : (args)=> ipcRenderer.invoke(\"createTypeCilinder\" , args),\r\n  printRoadMap  : ()=> ipcRenderer.send(\"printRoadMap\"),\r\n  readCilinderData : (args)=> ipcRenderer.invoke(\"readCilinderData\" , args)\r\n});\r\n\r\n\r\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvcHJlbG9hZC5qcyIsIm1hcHBpbmdzIjoiQUFBQSxRQUFRLDZCQUE2QixFQUFFLG1CQUFPLENBQUMsMEJBQVU7QUFDekQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQ0FBQztBQUNEO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9wZXJnYW1pbm8vLi9zcmMvcHJlbG9hZC5qcz82ZTQwIl0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IHsgY29udGV4dEJyaWRnZSwgaXBjUmVuZGVyZXIgfSA9IHJlcXVpcmUoJ2VsZWN0cm9uJyk7XHJcblxyXG5jb250ZXh0QnJpZGdlLmV4cG9zZUluTWFpbldvcmxkKCdwZXJnYW1pbm8nLCB7XHJcbiAgcmVhZENpbGluZGVyczogKCkgPT4gaXBjUmVuZGVyZXIuaW52b2tlKCdyZWFkQWxsQ2lsaW5kZXJzJyksXHJcbiAgcmVhZE9ubHlDaWxpbmRlciA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInJlYWRPbmx5Q2lsaW5kZXJcIiAsIGFyZ3MpLFxyXG4gIG5ld0NpbGluZGVyOiAoKSA9PiBpcGNSZW5kZXJlci5zZW5kKFwibmV3Q2lsaW5kZXJcIiksXHJcbiAgY29ycm9ib3JhdGVDaWxpbmRlcldpdGhQdXBwZXR0ZXIgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJjb3Jyb2JvcmF0ZUNpbGluZGVyV2l0aFB1cHBldHRlclwiICwgYXJncyksXHJcbiAgcmVhZE5ld0NpbGluZGVyIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwicmVhZE5ld0NpbGluZGVyXCIgLCBhcmdzKSxcclxuICBjcmVhdGVWYWx2ZSA6IChhcmdzKSA9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJjcmVhdGVWYWx2ZVwiICwgYXJncyksXHJcbiAgdXBkYXRlVmFsdmUgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJ1cGRhdGVWYWx2ZVwiICwgYXJncyksXHJcbiAgdXBkYXRlQ2lsaW5kZXIgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJ1cGRhdGVDaWxpbmRlclwiICwgIGFyZ3MpLFxyXG4gIGNyZWF0ZUNpbGluZGVyIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiY3JlYXRlQ2lsaW5kZXJcIiAsIGFyZ3MpLFxyXG4gIGNyZWF0ZVBlbmRpbmdDaWxpbmRlclBob3RvIDogKGFyZ3MpPT4gIGlwY1JlbmRlcmVyLmludm9rZShcImNyZWF0ZVBlbmRpbmdDaWxpbmRlclBob3RvXCIgLCBhcmdzKSxcclxuICByZWFkVmFsdmUgOiAoYXJncyk9PmlwY1JlbmRlcmVyLmludm9rZShcInJlYWRWYWx2ZVwiICwgYXJncyksXHJcbiAgcmVmcmVzaENpbGluZGVyTGlzdCA6ICgpID0+IGlwY1JlbmRlcmVyLnNlbmQoXCJyZWZyZXNoQ2lsaW5kZXJMaXN0XCIpLFxyXG4gIG9uQ2lsaW5kZXJMaXN0UmVmcmVzaCA6IChjYWxsYmFjaykgPT4ge1xyXG4gICAgY29uc3QgbGlzdGVuZXIgPSAoKSA9PiBjYWxsYmFjaygpO1xyXG4gICAgaXBjUmVuZGVyZXIub24oXCJyZWZyZXNoQ2lsaW5kZXJMaXN0XCIsIGxpc3RlbmVyKTtcclxuICAgIHJldHVybiAoKSA9PiBpcGNSZW5kZXJlci5yZW1vdmVMaXN0ZW5lcihcInJlZnJlc2hDaWxpbmRlckxpc3RcIiwgbGlzdGVuZXIpO1xyXG4gIH0sXHJcbiAgZ2V0SW5zaWRlaWQgOiAoKT0+IGlwY1JlbmRlcmVyLmludm9rZShcImdldEluc2lkZWlkXCIpLFxyXG4gIHJlYWRPbmx5Q2lsaW5kZXJQZW5kaW5nUGhvdG8gOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJyZWFkT25seUNpbGluZGVyUGVuZGluZ1Bob3RvXCIsIGFyZ3MpLFxyXG4gIG9wZW5UeXBlQ2lsaW5kZXJzIDogKCk9PiBpcGNSZW5kZXJlci5zZW5kKFwib3BlblR5cGVDaWxpbmRlcnNcIiksXHJcbiAgcmVhZEFsbFR5cGVDaWxpbmRlcnMgOiAoKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInJlYWRBbGxUeXBlQ2lsaW5kZXJzXCIpLFxyXG4gIHJlYWRPbmx5VHlwZUNpbGluZGVyIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwicmVhZE9ubHlUeXBlQ2lsaW5kZXJcIiAsIGFyZ3MpLFxyXG4gIHVwZGF0ZVR5cGVDaWxpbmRlciA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInVwZGF0ZVR5cGVDaWxpbmRlclwiICwgYXJncyksXHJcbiAgZGVsdGVDaWxpbmRlciA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcImRlbHRlQ2lsaW5kZXJcIiAsIGFyZ3MpLFxyXG4gIGNyZWF0ZVR5cGVDaWxpbmRlciA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcImNyZWF0ZVR5cGVDaWxpbmRlclwiICwgYXJncyksXHJcbiAgcHJpbnRSb2FkTWFwICA6ICgpPT4gaXBjUmVuZGVyZXIuc2VuZChcInByaW50Um9hZE1hcFwiKSxcclxuICByZWFkQ2lsaW5kZXJEYXRhIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwicmVhZENpbGluZGVyRGF0YVwiICwgYXJncylcclxufSk7XHJcblxyXG5cclxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/preload.js\n\n}");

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