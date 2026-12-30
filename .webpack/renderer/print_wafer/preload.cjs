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

eval("{const { contextBridge, ipcRenderer } = __webpack_require__(/*! electron */ \"electron\");\r\n\r\ncontextBridge.exposeInMainWorld('pergamino', {\r\n\r\n  // home renders\r\n  seeCilinders : ()=> ipcRenderer.send('seeCilinders'),\r\n\r\n  \r\n  readCilinders: () => ipcRenderer.invoke('readAllCilinders'),\r\n  readOnlyCilinder : (args)=> ipcRenderer.invoke(\"readOnlyCilinder\" , args),\r\n  newCilinder: () => ipcRenderer.send(\"newCilinder\"),\r\n  corroborateCilinderWithPuppetter : (args)=> ipcRenderer.invoke(\"corroborateCilinderWithPuppetter\" , args),\r\n  readNewCilinder : (args)=> ipcRenderer.invoke(\"readNewCilinder\" , args),\r\n  createValve : (args) => ipcRenderer.invoke(\"createValve\" , args),\r\n  updateValve : (args)=> ipcRenderer.invoke(\"updateValve\" , args),\r\n  updateCilinder : (args)=> ipcRenderer.invoke(\"updateCilinder\" ,  args),\r\n  createCilinder : (args)=> ipcRenderer.invoke(\"createCilinder\" , args),\r\n  createPendingCilinderPhoto : (args)=>  ipcRenderer.invoke(\"createPendingCilinderPhoto\" , args),\r\n  readValve : (args)=>ipcRenderer.invoke(\"readValve\" , args),\r\n  refreshCilinderList : () => ipcRenderer.send(\"refreshCilinderList\"),\r\n  onCilinderListRefresh : (callback) => {\r\n    const listener = () => callback();\r\n    ipcRenderer.on(\"refreshCilinderList\", listener);\r\n    return () => ipcRenderer.removeListener(\"refreshCilinderList\", listener);\r\n  },\r\n  getInsideid : ()=> ipcRenderer.invoke(\"getInsideid\"),\r\n  readOnlyCilinderPendingPhoto : (args)=> ipcRenderer.invoke(\"readOnlyCilinderPendingPhoto\", args),\r\n  openTypeCilinders : ()=> ipcRenderer.send(\"openTypeCilinders\"),\r\n  readAllTypeCilinders : ()=> ipcRenderer.invoke(\"readAllTypeCilinders\"),\r\n  readOnlyTypeCilinder : (args)=> ipcRenderer.invoke(\"readOnlyTypeCilinder\" , args),\r\n  updateTypeCilinder : (args)=> ipcRenderer.invoke(\"updateTypeCilinder\" , args),\r\n  delteCilinder : (args)=> ipcRenderer.invoke(\"delteCilinder\" , args),\r\n  createTypeCilinder : (args)=> ipcRenderer.invoke(\"createTypeCilinder\" , args),\r\n  printRoadMap  : ()=> ipcRenderer.send(\"printRoadMap\"),\r\n  readCilinderData : (args)=> ipcRenderer.invoke(\"readCilinderData\" , args),\r\n  commitmentSheet : ()=> ipcRenderer.send(\"commitmentSheet\"),\r\n\r\n  // commitmet sheet \r\n  readCilinderForCommitmentShet: (args) => ipcRenderer.invoke(\"readCilinderForCommitmentShet\", args),\r\n  \r\n  // compromiss sheet \r\n  compromisSheet : ()=> ipcRenderer.send(\"compromisSheet\"),\r\n  searchClient : (args)=> ipcRenderer.invoke(\"searchClient\" , args),\r\n  corroborateDomainWithPuppeter : (args)=>  ipcRenderer.invoke(\"corroborateDomainWithPuppeter\" , args),\r\n  /*print Wafer*/ printWafer : (args)=> ipcRenderer.send(\"printWafer\" , args),\r\n  readTextFile : (filePath)=> ipcRenderer.invoke(\"readTextFile\" , filePath),\r\n  saveUbication : (filePath, ubications)=> ipcRenderer.invoke(\"saveUbication\" , { filePath, ubications }),\r\n\r\n  // products\r\n  openProducts : ()=> ipcRenderer.send(\"openProducts\"),\r\n  createProudct: (args)=> ipcRenderer.invoke(\"createProudct\" , args),\r\n  readAllProducts : (args)=> ipcRenderer.invoke(\"readAllProducts\"),\r\n  freePreload : (args) => ipcRenderer.invoke(\"consoleAnswer\" , args)\r\n  \r\n});\r\n\r\n\r\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvcHJlbG9hZC5qcyIsIm1hcHBpbmdzIjoiQUFBQSxRQUFRLDZCQUE2QixFQUFFLG1CQUFPLENBQUMsMEJBQVU7QUFDekQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxrRkFBa0Ysc0JBQXNCO0FBQ3hHO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQ0FBQztBQUNEO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9wZXJnYW1pbm8vLi9zcmMvcHJlbG9hZC5qcz82ZTQwIl0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IHsgY29udGV4dEJyaWRnZSwgaXBjUmVuZGVyZXIgfSA9IHJlcXVpcmUoJ2VsZWN0cm9uJyk7XHJcblxyXG5jb250ZXh0QnJpZGdlLmV4cG9zZUluTWFpbldvcmxkKCdwZXJnYW1pbm8nLCB7XHJcblxyXG4gIC8vIGhvbWUgcmVuZGVyc1xyXG4gIHNlZUNpbGluZGVycyA6ICgpPT4gaXBjUmVuZGVyZXIuc2VuZCgnc2VlQ2lsaW5kZXJzJyksXHJcblxyXG4gIFxyXG4gIHJlYWRDaWxpbmRlcnM6ICgpID0+IGlwY1JlbmRlcmVyLmludm9rZSgncmVhZEFsbENpbGluZGVycycpLFxyXG4gIHJlYWRPbmx5Q2lsaW5kZXIgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJyZWFkT25seUNpbGluZGVyXCIgLCBhcmdzKSxcclxuICBuZXdDaWxpbmRlcjogKCkgPT4gaXBjUmVuZGVyZXIuc2VuZChcIm5ld0NpbGluZGVyXCIpLFxyXG4gIGNvcnJvYm9yYXRlQ2lsaW5kZXJXaXRoUHVwcGV0dGVyIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiY29ycm9ib3JhdGVDaWxpbmRlcldpdGhQdXBwZXR0ZXJcIiAsIGFyZ3MpLFxyXG4gIHJlYWROZXdDaWxpbmRlciA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInJlYWROZXdDaWxpbmRlclwiICwgYXJncyksXHJcbiAgY3JlYXRlVmFsdmUgOiAoYXJncykgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiY3JlYXRlVmFsdmVcIiAsIGFyZ3MpLFxyXG4gIHVwZGF0ZVZhbHZlIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwidXBkYXRlVmFsdmVcIiAsIGFyZ3MpLFxyXG4gIHVwZGF0ZUNpbGluZGVyIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwidXBkYXRlQ2lsaW5kZXJcIiAsICBhcmdzKSxcclxuICBjcmVhdGVDaWxpbmRlciA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcImNyZWF0ZUNpbGluZGVyXCIgLCBhcmdzKSxcclxuICBjcmVhdGVQZW5kaW5nQ2lsaW5kZXJQaG90byA6IChhcmdzKT0+ICBpcGNSZW5kZXJlci5pbnZva2UoXCJjcmVhdGVQZW5kaW5nQ2lsaW5kZXJQaG90b1wiICwgYXJncyksXHJcbiAgcmVhZFZhbHZlIDogKGFyZ3MpPT5pcGNSZW5kZXJlci5pbnZva2UoXCJyZWFkVmFsdmVcIiAsIGFyZ3MpLFxyXG4gIHJlZnJlc2hDaWxpbmRlckxpc3QgOiAoKSA9PiBpcGNSZW5kZXJlci5zZW5kKFwicmVmcmVzaENpbGluZGVyTGlzdFwiKSxcclxuICBvbkNpbGluZGVyTGlzdFJlZnJlc2ggOiAoY2FsbGJhY2spID0+IHtcclxuICAgIGNvbnN0IGxpc3RlbmVyID0gKCkgPT4gY2FsbGJhY2soKTtcclxuICAgIGlwY1JlbmRlcmVyLm9uKFwicmVmcmVzaENpbGluZGVyTGlzdFwiLCBsaXN0ZW5lcik7XHJcbiAgICByZXR1cm4gKCkgPT4gaXBjUmVuZGVyZXIucmVtb3ZlTGlzdGVuZXIoXCJyZWZyZXNoQ2lsaW5kZXJMaXN0XCIsIGxpc3RlbmVyKTtcclxuICB9LFxyXG4gIGdldEluc2lkZWlkIDogKCk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJnZXRJbnNpZGVpZFwiKSxcclxuICByZWFkT25seUNpbGluZGVyUGVuZGluZ1Bob3RvIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwicmVhZE9ubHlDaWxpbmRlclBlbmRpbmdQaG90b1wiLCBhcmdzKSxcclxuICBvcGVuVHlwZUNpbGluZGVycyA6ICgpPT4gaXBjUmVuZGVyZXIuc2VuZChcIm9wZW5UeXBlQ2lsaW5kZXJzXCIpLFxyXG4gIHJlYWRBbGxUeXBlQ2lsaW5kZXJzIDogKCk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJyZWFkQWxsVHlwZUNpbGluZGVyc1wiKSxcclxuICByZWFkT25seVR5cGVDaWxpbmRlciA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInJlYWRPbmx5VHlwZUNpbGluZGVyXCIgLCBhcmdzKSxcclxuICB1cGRhdGVUeXBlQ2lsaW5kZXIgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJ1cGRhdGVUeXBlQ2lsaW5kZXJcIiAsIGFyZ3MpLFxyXG4gIGRlbHRlQ2lsaW5kZXIgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJkZWx0ZUNpbGluZGVyXCIgLCBhcmdzKSxcclxuICBjcmVhdGVUeXBlQ2lsaW5kZXIgOiAoYXJncyk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJjcmVhdGVUeXBlQ2lsaW5kZXJcIiAsIGFyZ3MpLFxyXG4gIHByaW50Um9hZE1hcCAgOiAoKT0+IGlwY1JlbmRlcmVyLnNlbmQoXCJwcmludFJvYWRNYXBcIiksXHJcbiAgcmVhZENpbGluZGVyRGF0YSA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInJlYWRDaWxpbmRlckRhdGFcIiAsIGFyZ3MpLFxyXG4gIGNvbW1pdG1lbnRTaGVldCA6ICgpPT4gaXBjUmVuZGVyZXIuc2VuZChcImNvbW1pdG1lbnRTaGVldFwiKSxcclxuXHJcbiAgLy8gY29tbWl0bWV0IHNoZWV0IFxyXG4gIHJlYWRDaWxpbmRlckZvckNvbW1pdG1lbnRTaGV0OiAoYXJncykgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwicmVhZENpbGluZGVyRm9yQ29tbWl0bWVudFNoZXRcIiwgYXJncyksXHJcbiAgXHJcbiAgLy8gY29tcHJvbWlzcyBzaGVldCBcclxuICBjb21wcm9taXNTaGVldCA6ICgpPT4gaXBjUmVuZGVyZXIuc2VuZChcImNvbXByb21pc1NoZWV0XCIpLFxyXG4gIHNlYXJjaENsaWVudCA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInNlYXJjaENsaWVudFwiICwgYXJncyksXHJcbiAgY29ycm9ib3JhdGVEb21haW5XaXRoUHVwcGV0ZXIgOiAoYXJncyk9PiAgaXBjUmVuZGVyZXIuaW52b2tlKFwiY29ycm9ib3JhdGVEb21haW5XaXRoUHVwcGV0ZXJcIiAsIGFyZ3MpLFxyXG4gIC8qcHJpbnQgV2FmZXIqLyBwcmludFdhZmVyIDogKGFyZ3MpPT4gaXBjUmVuZGVyZXIuc2VuZChcInByaW50V2FmZXJcIiAsIGFyZ3MpLFxyXG4gIHJlYWRUZXh0RmlsZSA6IChmaWxlUGF0aCk9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJyZWFkVGV4dEZpbGVcIiAsIGZpbGVQYXRoKSxcclxuICBzYXZlVWJpY2F0aW9uIDogKGZpbGVQYXRoLCB1YmljYXRpb25zKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInNhdmVVYmljYXRpb25cIiAsIHsgZmlsZVBhdGgsIHViaWNhdGlvbnMgfSksXHJcblxyXG4gIC8vIHByb2R1Y3RzXHJcbiAgb3BlblByb2R1Y3RzIDogKCk9PiBpcGNSZW5kZXJlci5zZW5kKFwib3BlblByb2R1Y3RzXCIpLFxyXG4gIGNyZWF0ZVByb3VkY3Q6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcImNyZWF0ZVByb3VkY3RcIiAsIGFyZ3MpLFxyXG4gIHJlYWRBbGxQcm9kdWN0cyA6IChhcmdzKT0+IGlwY1JlbmRlcmVyLmludm9rZShcInJlYWRBbGxQcm9kdWN0c1wiKSxcclxuICBmcmVlUHJlbG9hZCA6IChhcmdzKSA9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJjb25zb2xlQW5zd2VyXCIgLCBhcmdzKVxyXG4gIFxyXG59KTtcclxuXHJcblxyXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/preload.js\n\n}");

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